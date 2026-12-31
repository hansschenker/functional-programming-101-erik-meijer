-- Lesson 010. Run ghci Comprehensions.hs and enter main.
module Main where

import Control.Monad (replicateM, unless)
import Data.List (sort)

squares :: [Integer] -> [Integer]
squares xs = [x*x | x <- xs]

evenSquares :: [Integer] -> [Integer]
evenSquares xs = [x*x | x <- xs, even x]

-- The order of the fields stays fixed. Only the generators move.
byRow, byColumn, viaConcat :: [a] -> [b] -> [(a,b)]
byRow xs ys = [(x,y) | x <- xs, y <- ys]
byColumn xs ys = [(x,y) | y <- ys, x <- xs]
viaConcat xs ys = concat [[(x,y) | y <- ys] | x <- xs]

-- One definition chooses the lower bound. The other tests a candidate.
dependent, guarded :: Int -> [(Int,Int)]
dependent n = [(x,y) | x <- [1..n], y <- [x..n]]
guarded n = [(x,y) | x <- [1..n], y <- [1..n], y >= x]

flatten :: [[a]] -> [a]
flatten xss = [x | xs <- xss, x <- xs]

-- Slides 10–12 consider positive inputs. These are small teaching examples.
factors :: Int -> [Int]
factors n = [d | d <- [1..n], n `mod` d == 0]

prime :: Int -> Bool
prime n = factors n == [1,n]

primes :: Int -> [Int]
primes n = [x | x <- [2..n], prime x]

-- HW04. Give the library operations fresh names for the comparisons below.
sum100 :: Integer
sum100 = sum (squares [1..100])

copies :: Int -> a -> [a]
copies n a = [a | _ <- [1..n]]

divides :: Int -> Int -> Bool
d `divides` n = d /= 0 && n `mod` d == 0

divisors :: Int -> [Int]
divisors n = [d | d <- [1..n], d `divides` n]

-- Bounded checks. For row order, compare with the expansion into concatMap.
rowLaws :: [Int] -> [Int] -> Bool
rowLaws xs ys = and
  [ byRow xs ys == concatMap (\x -> map (\y -> (x,y)) ys) xs
  , byRow xs ys == viaConcat xs ys
  , byColumn xs ys == concatMap (\y -> map (\x -> (x,y)) xs) ys
  , sort (byRow xs ys) == sort (byColumn xs ys)
  , length (byRow xs ys) == length xs * length ys
  , flatten [xs,[],ys] == xs ++ ys
  ]

triangleLaws :: Int -> Bool
triangleLaws n =
  dependent n == guarded n && length (dependent n) == n * (n+1) `div` 2

check :: String -> Bool -> IO ()
check label ok = unless ok (fail label) >> putStrLn ("OK  " ++ label)

main :: IO ()
main = do
  check "squares preserve order and repeated results" $
    squares [1..5] == [1,4,9,16,25] && evenSquares [4,2,3,2] == [16,4,4]
  check "the first two pairs reveal the generator order" $
    take 2 (byRow [1..3 :: Int] [4,5 :: Int]) == [(1,4),(1,5)] &&
    take 2 (byColumn [1..3 :: Int] [4,5 :: Int]) == [(1,4),(2,4)]
  check "the first infinite row supplies the whole prefix" $
    take 4 (byRow [1,2 :: Int] [1..]) == [(1,1),(1,2),(1,3),(1,4 :: Integer)]
  check "one level of nesting disappears" $
    flatten [[1,2,3],[],[4,5],[6 :: Int]] == [1..6] &&
    flatten [[[1],[2]],[[3 :: Int]]] == [[1],[2],[3]]
  check "dependent range and guard agree at all 101 bounds from 0 to 100" $
    dependent 3 == [(1,1),(1,2),(1,3),(2,2),(2,3),(3,3)] &&
    all triangleLaws [0..100]
  let inputs = concat [replicateM k [-1,0,1] | k <- [0..4]]
  check "14,641 pairs of short lists" $
    length inputs == 121 && and [rowLaws xs ys | xs <- inputs, ys <- inputs]
  check "sum of squares and 318 copy examples" $
    sum100 == 338350 && and [copies k c == replicate k c | k <- [-5..100], c <- "Q7Σ"]
  check "500 positive inputs and the zero divisor convention" $
    factors 15 == [1,3,5,15] && not (0 `divides` 15) &&
    and [divisors n == factors n && factors n == filter (\d -> n `rem` d == 0) [1..n]
        | n <- [1..500]]
  check "one, seven, fifteen and the twelve primes through 40" $
    map prime [1,7,15] == [False,True,False] &&
    primes 40 == [2,3,5,7,11,13,17,19,23,29,31,37]
