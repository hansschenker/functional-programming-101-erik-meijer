-- Lesson 008. Run ghci DefiningFunctions.hs and enter main to repeat the checks.
module Main where

import Control.Exception (ErrorCall, evaluate, try)
import Control.Monad (replicateM, unless)

-- Integer avoids the bounded Int edge case discussed in the notes.
absIf, absGuard, signIf, signGuard :: Integer -> Integer
absIf n = if n >= 0 then n else -n

absGuard n
  | n >= 0    = n
  | otherwise = -n

signIf n = if n < 0 then -1 else if n == 0 then 0 else 1

signGuard n
  | n < 0     = -1
  | n == 0    = 0
  | otherwise = 1

negateBool :: Bool -> Bool
negateBool False = True
negateBool True  = False

-- The browser reads these eight sets of equations from this file.
type Binary = Bool -> Bool -> Bool

andTable, andCompact, andLeft, andRight :: Binary
andTable True  True  = True
andTable True  False = False
andTable False True  = False
andTable False False = False

andCompact True True = True
andCompact _    _    = False

andLeft True  b = b
andLeft False _ = False

andRight a True  = a
andRight _ False = False

orTable, orCompact, orLeft, orRight :: Binary
orTable False False = False
orTable False True  = True
orTable True  False = True
orTable True  True  = True

orCompact False False = False
orCompact _     _     = True

orLeft False b = b
orLeft True  _ = True

orRight a False = a
orRight _ True  = True

-- Slides 21-22. Three ways to handle every list shape and two translations of &&.
safeIf, safeGuard, safeTail :: [a] -> [a]
safeIf xs = if null xs then [] else tail xs

safeGuard xs
  | null xs   = []
  | otherwise = tail xs

safeTail []     = []
safeTail (_:xs) = xs

safeHead :: [a] -> Maybe a
safeHead []    = Nothing
safeHead (x:_) = Just x

-- Ask follow-up. Match the list shape, then test the value that was bound.
classifyFirst :: [Integer] -> String
classifyFirst [] = "empty"
classifyFirst (n:_)
  | n < 0     = "negative"
  | n == 0    = "zero"
  | otherwise = "positive"

andNested, andIf :: Binary
andNested a b = if a then (if b then True else False) else False
andIf a b = if a then b else False

-- A matching pattern can still fall through when its guard fails.
sameFirstTwo :: Eq a => [a] -> Bool
sameFirstTwo (x:y:_) | x == y = True
sameFirstTwo _                = False

-- Verification. Only the test harness deliberately supplies undefined.
lists :: [[Int]]
lists = concat [replicateM n [-1,0,1] | n <- [0..7]]

check :: String -> Bool -> IO ()
check label ok = unless ok (error label)

checkList :: [Int] -> Bool
checkList xs =
  all (\f -> f xs == drop 1 xs) [safeIf, safeGuard, safeTail] &&
  maybe [] (:[]) (safeHead xs) == take 1 xs &&
  classifyFirst (map toInteger xs) == maybe "empty" describe (safeHead xs) &&
  sameFirstTwo xs == (length xs >= 2 && xs !! 0 == xs !! 1)
  where
    describe n = case compare n 0 of
      LT -> "negative"
      EQ -> "zero"
      GT -> "positive"

-- Force just a Bool. Catching the exception lets the other cases run.
observe :: Bool -> IO (Either String Bool)
observe expression = do
  outcome <- try (evaluate expression) :: IO (Either ErrorCall Bool)
  pure (either (const (Left "error")) Right outcome)

inputs :: [Bool]
inputs = [False, True, undefined]

outcomes :: Binary -> IO [Either String Bool]
outcomes f = sequence [observe (f a b) | a <- inputs, b <- inputs]

agreements :: Binary -> [Binary] -> IO [Int]
agreements reference variants = do
  expected <- outcomes reference
  actual <- mapM outcomes variants
  pure [length (filter id (zipWith (==) expected result)) | result <- actual]

main :: IO ()
main = do
  check "numeric branches" (and
    [absIf n == abs n && absGuard n == abs n &&
     signIf n == signum n && signGuard n == signum n | n <- [-1000..1000]])
  check "list cases" (length lists == 3280 && all checkList lists)
  check "ignored head" (safeTail (undefined : [1,2 :: Int]) == [1,2])
  check "ignored tail" (safeHead ((1 :: Int) : undefined) == Just 1)
  check "classify only the first value" (classifyFirst (3 : undefined) == "positive")
  check "an empty list differs from zero" (classifyFirst [] /= classifyFirst [0])
  check "infinite list" (take 3 (safeTail [1..]) == [2,3,4 :: Int])
  let ands = [andTable, andCompact, andLeft, andRight]
      ors  = [orTable, orCompact, orLeft, orRight]
  check "truth tables" (and
    [negateBool a == not a && all (\f -> f a b == (a && b)) ands &&
     all (\f -> f a b == (a || b)) ors | a <- [False, True], b <- [False, True]])
  countsAnd <- agreements (&&) ands
  countsOr  <- agreements (||) ors
  check "demand for &&" (countsAnd == [8,9,9,7])
  check "demand for ||" (countsOr == [8,9,9,7])
  countsIf <- agreements (&&) [andNested, andIf]
  check "translation into if" (countsIf == [9,9])
  putStrLn "Passed 2001 integers, 3280 lists and 72 Boolean cases."
  putStrLn ("Agreements out of nine (table, compact, left, right): " ++ show (countsAnd,countsOr))
