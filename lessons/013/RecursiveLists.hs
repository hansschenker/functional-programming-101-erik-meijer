-- Chapter 5, Part 2. Start ghci RecursiveLists.hs and enter main.
module Main where

import Control.Exception (ErrorCall, evaluate, try)
import Control.Monad (replicateM, unless)
import Data.List (sort)

-- Slides 16–18. The pivot comes out before either comprehension runs.
qsort :: [Int] -> [Int]
qsort [] = []
qsort (x:xs) = qsort smaller ++ [x] ++ qsort larger
  where
    smaller = [a | a <- xs, a <= x]
    larger  = [b | b <- xs, b > x]

-- A deliberate mistake from the study question: neither side accepts a tie.
loseTies :: [Int] -> [Int]
loseTies []     = []
loseTies (x:xs) = loseTies [a | a <- xs, a < x] ++ [x] ++ loseTies [b | b <- xs, b > x]

-- Slide 20. The names keep the Prelude versions available for comparison.
-- The lecture assumes a nonnegative count. Also handle negatives as Prelude does.
replicateRec :: Int -> a -> [a]
replicateRec n _ | n <= 0 = []
replicateRec n a = a : replicateRec (n-1) a

-- Like (!!), this is partial. State both invalid cases explicitly.
indexRec :: [a] -> Int -> a
indexRec _ i | i < 0 = error "negative index"
indexRec [] _        = error "index beyond the end"
indexRec (x:_) 0     = x
indexRec (_:xs) i    = indexRec xs (i-1)

-- An alternative when a missing index is a normal outcome.
indexMaybe :: [a] -> Int -> Maybe a
indexMaybe _ i | i < 0 = Nothing
indexMaybe [] _        = Nothing
indexMaybe (x:_) 0     = Just x
indexMaybe (_:xs) i    = indexMaybe xs (i-1)

elemRec :: Eq a => a -> [a] -> Bool
elemRec _ []     = False
elemRec a (x:xs)
  | a == x    = True
  | otherwise = elemRec a xs

-- Connection to Part 1: (||) can ignore the answer for the tail.
elemFold :: Eq a => a -> [a] -> Bool
elemFold a = foldr (\x rest -> a == x || rest) False

-- Optional chapter exercises, slides 21–22. Both inputs to merge must be sorted.
merge :: Ord a => [a] -> [a] -> [a]
merge [] ys = ys
merge xs [] = xs
merge (x:xs) (y:ys)
  | x <= y    = x : merge xs (y:ys)
  | otherwise = y : merge (x:xs) ys

msort :: Ord a => [a] -> [a]
msort []  = []
msort [x] = [x]
msort xs  = merge (msort ys) (msort zs)
  where (ys,zs) = splitAt (length xs `div` 2) xs

-- Bounded verification. An ordered result alone can still be missing copies.
ordered :: [Int] -> Bool
ordered xs = and [x <= y | (x,y) <- zip xs (drop 1 xs)]

samples :: Int -> [[Int]]
samples limit = concat [replicateM n [-1,0,1] | n <- [0..limit]]

sortLaws :: [Int] -> Bool
sortLaws xs = ordered result && length result == length xs &&
              result == sort xs && msort xs == result
  where result = qsort xs

fails :: Int -> IO Bool
fails i = do
  answer <- try (evaluate (indexRec "abc" i)) :: IO (Either ErrorCall Char)
  pure (either (const True) (const False) answer)

check :: String -> Bool -> IO ()
check label passed = unless passed (fail label) >> putStrLn ("OK  " ++ label)

main :: IO ()
main = do
  check "lecture example, singleton and duplicate pivot" $
    qsort [3,2,4,1,5] == [1..5] && qsort [7] == [7] &&
    qsort [3,2,3,1] == [1,2,3,3] && loseTies [3,2,3,1] == [1,2,3]
  let inputs = samples 7
      short = samples 5
      sortedInputs = filter ordered short
      valid = [(xs,i) | xs <- short, i <- [0..length xs-1]]
      queries = [(x,xs) | xs <- short, x <- [-1,0,1,2]]
  check "both sorts agree with Data.List.sort on 3,280 lists" $
    length inputs == 3280 && all sortLaws inputs
  check "303 nonnegative replication cases and a negative count" $
    and [replicateRec n c == replicate n c | n <- [0..100], c <- "Q7Σ"] &&
    replicateRec (-1) 'Q' == ""
  check "1,641 valid positions" $
    length valid == 1641 &&
    and [indexRec xs i == xs !! i && indexMaybe xs i == Just (xs !! i) | (xs,i) <- valid]
  bad <- mapM fails [-1,3]
  check "both invalid boundaries on all 364 short lists and both error paths" $
    and bad && and [indexMaybe xs i == Nothing | xs <- short, i <- [-1,length xs]]
  check "1,456 membership queries" $
    length queries == 1456 && and [elemRec a xs == elem a xs && elemFold a xs == elem a xs
                                 | (a,xs) <- queries]
  check "skip a head, stop early and use a finite prefix" $
    indexRec (undefined : 'Q' : undefined) 1 == 'Q' &&
    indexMaybe [1..] 3 == Just (4 :: Int) &&
    elemRec 'b' ('a':'b':undefined) && elemFold 'b' ('a':'b':undefined) &&
    elemRec (4 :: Int) [1..]
  check "3,136 pairs of sorted lists" $
    length sortedInputs == 56 &&
    and [merge xs ys == sort (xs ++ ys) | xs <- sortedInputs, ys <- sortedInputs]
