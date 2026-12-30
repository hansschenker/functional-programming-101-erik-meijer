-- Lesson 015. Run ghci Foldr.hs beside Fusion.hs and type main.
module Main where

import Control.Exception (ErrorCall, evaluate, try)
import Control.Monad (replicateM, unless)
import Fusion (sumSquares, sumSquaresFused)

-- The two cases from the lecture. The capital R leaves Prelude.foldr available.
foldR :: (a -> b -> b) -> b -> [a] -> b
foldR _    v []     = v
foldR step v (x:xs) = step x (foldR step v xs)

sumR, productR :: Num a => [a] -> a
sumR     = foldR (+) 0
productR = foldR (*) 1

andR, orR :: [Bool] -> Bool
andR = foldR (&&) True
orR  = foldR (||) False

lengthR :: [a] -> Int
lengthR = foldR (\_ n -> 1 + n) 0

-- The lecture's derivation. Appending on the right repeatedly is quadratic.
reverseR :: [a] -> [a]
reverseR = foldR (\x rest -> rest ++ [x]) []

append :: [a] -> [a] -> [a]
append xs ys = foldR (:) ys xs

-- Slide 24, exercise 3. Compare each with its recursive form from Part 1.
mapR :: (a -> b) -> [a] -> [b]
mapR f = foldr (\x rest -> f x : rest) []

filterR :: (a -> Bool) -> [a] -> [a]
filterR p = foldr (\x rest -> if p x then x : rest else rest) []

-- Serial composition: filter, then map, then add. No intermediate list here.
sumSelected :: (a -> Bool) -> (a -> Int) -> [a] -> Int
sumSelected p f = foldr (\x rest -> if p x then f x + rest else rest) 0

-- Banana split on finite inputs. Each component gets its own base and step.
sumProduct :: Num a => [a] -> (a,a)
sumProduct = foldr (\x (s,p) -> (x + s, x * p)) (0,1)

-- Verification. Small exhaustive inputs make order, duplication and zero visible.
lists :: [[Int]]
lists = concat [replicateM n [-1,0,1] | n <- [0..7]]

transforms :: [Int -> Int]
transforms = [id, (+1), (*2), negate]

predicates :: [Int -> Bool]
predicates = [even, odd, (>0), const True, const False]

laws :: [Int] -> Bool
laws xs = and
  [ foldR (:) [] xs == xs
  , foldR (-) 0 xs == foldr (-) 0 xs
  , sumR xs == sum xs
  , productR xs == product xs
  , andR (map even xs) == and (map even xs)
  , orR (map even xs) == or (map even xs)
  , lengthR xs == length xs
  , reverseR xs == reverse xs
  , all (\ys -> append xs ys == xs ++ ys) [[],[4,5],xs]
  , mapR even xs == map even xs
  , mapR (\x -> [x,x+1]) xs == [[x,x+1] | x <- xs]
  , sumProduct xs == (sum xs, product xs)
  , sumSquares xs == sum [x*x | x <- xs]
  , sumSquaresFused xs == sumSquares xs
  , and [sumSelected p f xs == sum [f x | x <- xs, p x]
        | p <- predicates, f <- transforms]
  ]

-- Count agreements in the supplied homework alternatives. See exercises.md.
score :: [rule] -> (rule -> [Int] -> [Int]) -> (rule -> [Int] -> [Int]) -> Int
score rules reference candidate = length
  [() | xs <- lists, rule <- rules, candidate rule xs == reference rule xs]

mapD :: (a -> b) -> [a] -> [b]
mapD f = foldl (\acc x -> acc ++ [f x]) []

mapScores, filterScores :: [Int]
mapScores = map (score transforms map)
  [ \f -> foldr (\x rest -> rest ++ [f x]) []
  , \f -> foldl (\acc x -> f x : acc) []
  , mapD
  , mapR
  ]

filterScores = map (score predicates filter)
  [ \p -> foldl (\acc x -> if p x then x : acc else acc) []
  , \p -> foldr (\x rest -> if p x then x : rest else rest) []
  , \p -> foldr (\x rest -> if p x then rest ++ [x] else rest) []
  , filterR
  ]

check :: String -> Bool -> IO ()
check label ok = unless ok (error label)

expectError :: String -> Int -> IO ()
expectError label value = do
  result <- try (evaluate value) :: IO (Either ErrorCall Int)
  case result of
    Left _  -> pure ()
    Right _ -> error label

main :: IO ()
main = do
  let xs = [1,2,3] :: [Int]
  check "direction" (foldr (-) 0 xs == 2 && foldl (-) 0 xs == (-6))
  check "definitions and laws" (length lists == 3280 && all laws lists)
  check "map choices a c d and derived" (mapScores == [640,640,13120,13120])
  check "filter choices a b c and derived" (filterScores == [10984,16400,10984,16400])
  check "map prefix" (take 4 (mapR (*2) [1..]) == [2,4,6,8 :: Int])
  check "filter prefix" (take 4 (filterR even [1..]) == [2,4,6,8 :: Int])
  check "and stops" (not (andR (False : undefined)))
  check "or stops" (orR (True : undefined))
  let partial = 2 : error "tail demanded" :: [Int]
  check "mapR streams" (head (mapR (+1) partial) == 3)
  expectError "mapD should need the tail" (head (mapD (+1) partial))
  -- A non-strict outer function can ignore a missing input spine.
  let h = const (42 :: Int) :: Int -> Int
      step _ r = r
      missing = undefined :: [Int]
  check "total input" (all (\ys -> h (sumR ys) == foldr step (h 0) ys) lists)
  check "outer function ignores input" (h (sumR missing) == 42)
  expectError "fold needs the first constructor" (foldr step (h 0) missing)
  putStrLn "Passed 3280 lists, 65600 filter/map/sum cases, prefix and strictness checks."
  putStrLn ("Map agreements (a,c,d,derived) = " ++ show mapScores)
  putStrLn ("Filter agreements (a,b,c,derived) = " ++ show filterScores)
