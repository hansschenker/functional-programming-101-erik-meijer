-- Lesson 012. Start ghci RecursiveFunctions.hs and enter main.
module Main where

import Control.Monad (replicateM, unless)
import Data.List (foldl')
import Numeric.Natural (Natural)

-- Use natural numbers for counts and Integer for exact products.
factorial :: Natural -> Integer
factorial 0 = 1
factorial n = toInteger n * factorial (n - 1)

checkedFactorial :: Integer -> Maybe Integer
checkedFactorial n
  | n < 0     = Nothing
  | otherwise = Just (factorial (fromInteger n))

sumdown :: Natural -> Integer
sumdown 0 = 0
sumdown n = toInteger n + sumdown (n - 1)

-- Slides 8–13. Write out each recursion before abstracting it.
productRec :: [Integer] -> Integer
productRec []     = 1
productRec (x:xs) = x * productRec xs

lengthRec :: [a] -> Int
lengthRec []     = 0
lengthRec (_:xs) = 1 + lengthRec xs

reverseRec :: [a] -> [a]
reverseRec []     = []
reverseRec (x:xs) = reverseRec xs ++ [x]

-- Factor out the common recursive call on the tail.
foldList :: (a -> b -> b) -> b -> [a] -> b
foldList _    z []     = z
foldList step z (x:xs) = step x (foldList step z xs)

productFold :: [Integer] -> Integer
productFold = foldList (*) 1

lengthFold :: [a] -> Int
lengthFold = foldList (\_ n -> 1+n) 0

reverseFold :: [a] -> [a]
reverseFold = foldList (\x ys -> ys ++ [x]) []

-- A generator visits the input. A failed guard skips only the current value.
keepEven, keepRec, keepFold :: [Integer] -> [Integer]
keepEven xs = [x | x <- xs, even x]

keepRec []     = []
keepRec (x:xs)
  | even x    = x : keepRec xs
  | otherwise = keepRec xs

keepFold = foldList (\x rest -> if even x then x:rest else rest) []

-- An iteration carries a running answer into the next call.
productIter :: [Integer] -> Integer
productIter = go 1
  where
    go acc []     = acc
    go acc (x:xs) = let next = acc*x in next `seq` go next xs

-- Make the accumulator update and starting value parameters.
loop :: (b -> a -> b) -> b -> [a] -> b
loop _    acc []     = acc
loop step acc (x:xs) = let next = step acc x in next `seq` loop step next xs

-- Slides 14–15. Keep the slide's zero-only test to examine its domain.
zipRec :: [a] -> [b] -> [(a,b)]
zipRec [] _          = []
zipRec _ []          = []
zipRec (x:xs) (y:ys) = (x,y) : zipRec xs ys

dropSlide :: Integer -> [a] -> [a]
dropSlide 0 xs     = xs
dropSlide _ []     = []
dropSlide n (_:xs) = dropSlide (n-1) xs

dropRec :: Int -> [a] -> [a]
dropRec n xs | n <= 0 = xs
dropRec _ []          = []
dropRec n (_:xs)      = dropRec (n-1) xs

appendRec :: [a] -> [a] -> [a]
appendRec [] ys     = ys
appendRec (x:xs) ys = x : appendRec xs ys

-- HW5_Ex0, HW5_Ex4 and HW5_Ex5.
power :: Integer -> Natural -> Integer
power _ 0 = 1
power m n = m * power m (n-1)

andRec :: [Bool] -> Bool
andRec []     = True
andRec (b:bs) = b && andRec bs

concatRec :: [[a]] -> [a]
concatRec []       = []
concatRec (xs:xss) = xs ++ concatRec xss

-- A deliberately order-sensitive step for comparing the two folds.
combine :: Integer -> Integer -> Integer
combine a b = 10*a+b

samples :: Int -> [a] -> [[a]]
samples limit items = concat [replicateM k items | k <- [0..limit]]

listLaws :: [Integer] -> Bool
listLaws xs = and
  [ all (== product xs) [productRec xs, productFold xs, productIter xs,
                         foldr (*) 1 xs, loop (*) 1 xs, foldl' (*) 1 xs]
  , all (== filter even xs) [keepEven xs, keepRec xs, keepFold xs]
  , product (keepEven xs) == loop (*) 1 (keepRec xs)
  , lengthRec xs == length xs && lengthFold xs == length xs
  , reverseRec xs == reverse xs && reverseFold xs == reverse xs
  , loop (flip (:)) [] xs == reverse xs
  , foldList combine 0 xs == foldr combine 0 xs
  , loop combine 0 xs == foldl' combine 0 xs
  , and [dropRec n xs == drop n xs | n <- [-2..9]]
  , and [dropSlide (toInteger n) xs == drop n xs | n <- [0..9]]
  ]

pairLaws :: [Integer] -> [Integer] -> Bool
pairLaws xs ys =
  zipRec xs ys == zip xs ys && appendRec xs ys == xs ++ ys &&
  foldList (:) ys xs == xs ++ ys && productIter (xs ++ ys) == productIter xs * productIter ys

check :: String -> Bool -> IO ()
check name ok = unless ok (fail name) >> putStrLn ("OK  " ++ name)

main :: IO ()
main = do
  check "factorial, sumdown and negative input" $
    checkedFactorial (-1) == Nothing &&
    and [checkedFactorial n == Just (product [1..n]) &&
         sumdown (fromInteger n) == sum [1..n] | n <- [0..100]]
  let lists = samples 7 [-1,0,2]
      short = samples 4 [-1,0,2]
  check "3,280 lists including empty and repeated values" $
    length lists == 3280 && all listLaws lists
  check "14,641 pairs of lists" $
    length short == 121 && and [pairLaws xs ys | xs <- short, ys <- short]
  check "order-sensitive step and negative drop" $
    foldList combine 0 [2,3,4] == 90 && loop combine 0 [2,3,4] == 234 &&
    dropSlide (-1) "abc" == "" && dropRec (-1) "abc" == "abc"
  check "demand, short-circuiting and finite observations" $
    take 3 (keepFold [1..]) == [2,4,6] &&
    take 3 (keepRec (iterate (+1) 1)) == [2,4,6] &&
    lengthRec [undefined,undefined] == 2 &&
    not (andRec (False : undefined)) &&
    not (foldList (&&) True (False : undefined)) &&
    take 3 (appendRec [1..] undefined) == [1,2,3 :: Integer] &&
    zipRec "ab" [1..] == [('a',1),('b',2 :: Integer)]
  check "143 powers" $
    and [power m n == m^n | m <- [0..10], n <- [0..12]]
  let bools = samples 10 [False,True]
      nested = samples 6 [[],[0],[1],[-1,1 :: Integer]]
  check "2,047 Boolean lists" $
    length bools == 2047 && all (\xs -> andRec xs == and xs && andRec xs == foldr (&&) True xs) bools
  check "5,461 lists of lists" $
    length nested == 5461 && all (\xss -> concatRec xss == concat xss && concatRec xss == foldr (++) [] xss) nested
