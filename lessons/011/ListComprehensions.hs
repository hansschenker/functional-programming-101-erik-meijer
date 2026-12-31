-- Lesson 011. Load with ghci ListComprehensions.hs and enter main.
module Main where

import Control.Monad (replicateM, unless)
import Data.Char (isLower)
import Data.List (elemIndices, sort)

-- Slides 13–15. The left argument of zip decides the empty case.
pairs :: [a] -> [(a, a)]
pairs xs = zip xs (tail xs)

sorted :: Ord a => [a] -> Bool
sorted xs = and [x <= y | (x, y) <- pairs xs]

-- Slide 16 bounds the indices. Meijer and Hutton also use [0..].
positionsBounded, positions, positionsByFind :: Eq a => a -> [a] -> [Int]
positionsBounded x xs = [i | (y, i) <- zip xs [0..n], x == y]
  where n = length xs - 1

positions x xs = [i | (y, i) <- zip xs [0..], x == y]

-- HW4_Ex5. This find returns every matching value, unlike Data.List.find.
find :: Eq k => k -> [(k, v)] -> [v]
find key table = [v | (k, v) <- table, key == k]

positionsByFind x xs = find x (zip xs [0..])

-- Slide 19 and Hutton §5.4 use different tests for lowercase.
lowers, lowersASCII :: String -> Int
lowers xs = length [x | x <- xs, isLower x]
lowersASCII xs = length [x | x <- xs, x >= 'a', x <= 'z']

-- HW4_Ex6. The exercise assumes vectors of equal length.
scalarproduct :: [Int] -> [Int] -> Int
scalarproduct xs ys = sum [x * y | (x, y) <- zip xs ys]

-- A different contract for finite inputs. Keep a length error distinct from zero.
checkedProduct :: [Int] -> [Int] -> Maybe Int
checkedProduct xs ys
  | length xs == length ys = Just (scalarproduct xs ys)
  | otherwise              = Nothing

-- Chapter review, slides 20–21 and HW4_Ex2–3. Use small bounds with Int.
pyths :: Int -> [(Int, Int, Int)]
pyths n = [(x,y,z) | x <- [1..n], y <- [1..n], z <- [1..n],
                     x*x + y*y == z*z]

properFactors :: Int -> [Int]
properFactors n = [d | d <- [1..n-1], n `mod` d == 0]

perfects :: Int -> [Int]
perfects n = [x | x <- [1..n], sum (properFactors x) == x]

-- Independent checks over short lists. All arithmetic here fits in Int.
samples :: Int -> [[Int]]
samples limit = concat [replicateM n [-1,0,1] | n <- [0..limit]]

listLaws :: [Int] -> Bool
listLaws xs = and
  [ pairs xs == zip xs (drop 1 xs)
  , length (pairs xs) == max 0 (length xs - 1)
  , sorted xs == (xs == sort xs)
  , and [f x xs == elemIndices x xs | x <- [-1,0,1,2],
         f <- [positionsBounded, positions, positionsByFind]]
  ]

vectorLaws :: [Int] -> [Int] -> Bool
vectorLaws xs ys = and
  [ length (zip xs ys) == min (length xs) (length ys)
  , scalarproduct xs ys == expected
  , checkedProduct xs ys == if length xs == length ys then Just expected else Nothing
  ]
  where
    n = min (length xs) (length ys)
    expected = sum [xs !! i * ys !! i | i <- [0..n-1]]

check :: String -> Bool -> IO ()
check label ok = unless ok (fail label) >> putStrLn ("OK  " ++ label)

main :: IO ()
main = do
  check "zip stops at the shorter input" $
    zip "abc" [1..4 :: Int] == [('a',1),('b',2),('c',3)]
  check "the first descent settles sorted" $
    not (sorted (1 : 3 : 2 : undefined :: [Int]))
  check "indices precede filtering" $
    positions 0 [1,0,0,1,0,1,1,0 :: Int] == [1,2,4,7] &&
    positionsByFind 's' "Mississippi" == [2,3,5,6] &&
    take 4 (positions 'b' (cycle "abc")) == [1,4,7,10]
  check "lowercase depends on the predicate" $
    map lowers ["","Haskell","Zürich","42!"] == [0,6,5,0] &&
    map lowersASCII ["","Haskell","Zürich","42!"] == [0,6,4,0]
  check "equal lengths, unequal lengths and empty vectors" $
    scalarproduct [1,2,3] [4,5,6] == 32 &&
    scalarproduct [1,2,3] [4,5] == 14 &&
    checkedProduct [1,2,3] [4,5] == Nothing &&
    checkedProduct [] [] == Just 0
  check "both orders of the legs and proper divisors" $
    null (pyths 4) && pyths 5 == [(3,4,5),(4,3,5)] &&
    null (perfects 5) && perfects 500 == [6,28,496]
  let lists = samples 7
      vectors = samples 4
  check ("pairs, sorted and positions on " ++ show (length lists) ++ " lists") $
    all listLaws lists
  check ("zip and scalar products on " ++ show (length vectors * length vectors) ++ " vector pairs") $
    and [vectorLaws xs ys | xs <- vectors, ys <- vectors]
