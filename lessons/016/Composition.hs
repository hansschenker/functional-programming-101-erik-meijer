-- Lesson 016. Run ghci Composition.hs and enter main.
module Main where

import Control.Monad (replicateM, unless)
import Data.Char (isAlpha, isSpace)

-- Compare compose with (.) and oddC with odd.
compose :: (b -> c) -> (a -> b) -> a -> c
compose f g x = f (g x)

oddC :: Integral a => a -> Bool
oddC = not . even

oddLength :: [a] -> Bool
oddLength = not . even . length

-- A fold can build either a number or a new function.
addMany :: [Integer] -> Integer
addMany = foldr (+) 0

composeMany :: [a -> a] -> a -> a
composeMany = foldr (.) id

addFive, addInSteps :: Integer -> Integer
addFive n = n + addMany [2, 3]
addInSteps = composeMany [(+2), (+3)]

-- The intermediate list holds truth values.
allC, anyC :: (a -> Bool) -> [a] -> Bool
allC p = and . map p
anyC p = or  . map p

-- Ask whether this head settles the question before demanding rest.
allR, anyR :: (a -> Bool) -> [a] -> Bool
allR p = foldr (\x rest -> p x && rest) True
anyR p = foldr (\x rest -> p x || rest) False

takeWhileR :: (a -> Bool) -> [a] -> [a]
takeWhileR p = foldr step []
  where
    step x rest
      | p x       = x : rest
      | otherwise = []

-- The pair stores (whole input, suffix after the passing prefix).
-- A lazy pattern lets the first failure release a cell immediately.
dropWhileR :: (a -> Bool) -> [a] -> [a]
dropWhileR p = snd . foldr step ([], [])
  where
    step x ~(xs, suffix) = (whole, if p x then suffix else whole)
      where whole = x : xs

-- Exhaust every list of length 0 through 7 over three values.
samples :: [[Int]]
samples = concat [replicateM n [-1,0,1] | n <- [0..7]]

predicates :: [Int -> Bool]
predicates = [even, odd, (>0), const True, const False]

compositionLaws :: [Int] -> Bool
compositionLaws xs = and
  [ ((not . even) . length) xs == (not . (even . length)) xs
  , (id . oddLength) xs == oddLength xs
  , (oddLength . id) xs == oddLength xs
  , oddLength xs == odd (length xs)
  ]

laws :: (Int -> Bool) -> [Int] -> Bool
laws p xs = and
  [ allC p xs == all p xs, allR p xs == all p xs
  , anyC p xs == any p xs, anyR p xs == any p xs
  , allR p xs == not (anyR (not . p) xs)
  , anyR p xs == not (allR (not . p) xs)
  , before == takeWhile p xs, after == dropWhile p xs
  , before ++ after == xs, (before, after) == span p xs
  , all p before
  , case after of
      []  -> True
      y:_ -> not (p y)
  ]
  where
    before = takeWhileR p xs
    after  = dropWhileR p xs

check :: String -> Bool -> IO ()
check label ok = unless ok (error label) >> putStrLn ("OK  " ++ label)

main :: IO ()
main = do
  check "composition and oddness" $
    and [compose not even n == oddC n && oddC n == odd n | n <- [-100..100 :: Int]]
  check "addition and composition agree for translations" $
    and [addFive n == addInSteps n && addInSteps n == n + 5 &&
         composeMany [] n == n + addMany [] | n <- [-100..100]]
  check "composition laws on 3,280 lists" $
    length samples == 3280 && all compositionLaws samples
  check "lecture examples" $
    allR even [2,4,6,8,10 :: Int] &&
    anyR isSpace "abc def" && takeWhileR isAlpha "abc def" == "abc" &&
    dropWhileR isSpace "   abc" == "abc"
  check "empty answers" $
    allR isAlpha [] && not (anyR isAlpha []) &&
    null (takeWhileR isAlpha []) && null (dropWhileR isAlpha [])
  let cases = [laws p xs | xs <- samples, p <- predicates]
  check "16,400 predicate and list cases" (length cases == 16400 && and cases)
  let hit = 2 : undefined :: [Int]
      miss = 3 : undefined :: [Int]
  check "a decisive head is enough" $
    not (allR even miss) && not (allC even miss) &&
    anyR even hit && anyC even hit &&
    null (takeWhileR even miss) && head (dropWhileR even miss) == 3
  check "the suffix survives without further predicate calls" $
    dropWhileR (\x -> if x == 4 then error "tested past boundary" else even x)
               [2,3,4 :: Int] == [3,4]
  check "productive prefixes on infinite inputs" $
    takeWhileR (<4) [1..] == [1,2,3 :: Integer] &&
    take 3 (dropWhileR (<4) [1..]) == [4,5,6 :: Integer] &&
    take 3 (takeWhileR (const True) [1..]) == [1,2,3 :: Integer]
