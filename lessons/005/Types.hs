-- Lesson 005. Load with ghci Types.hs and try :type on the examples.
module Main where

import Control.Monad (replicateM, unless)
import Data.List (nub)

-- Read from the outside in. An inner list may have a different length.
bools :: [Bool]
bools = [True, False, True]

nums :: [[Int]]
nums = [[1], [], [2,3]]

letters :: String
letters = ['F','P']

-- Compare :type rows, :type columns and :type shortColumns.
rows :: [(String, Bool)]
rows = [("Ada",True), ("Bo",False), ("Cy",True)]

columns, shortColumns :: ([String], [Bool])
columns      = unzip rows
shortColumns = (["Ada","Bo"], [True])

present :: [(String, Bool)] -> [String]
present entries = [name | (name, True) <- entries]

-- All possible total pairs of flags.
flags :: [Bool]
flags = [False, True]

pairs :: [(Bool, Bool)]
pairs = [(a,b) | a <- flags, b <- flags]

-- Choose False or True at each of n positions. Try bitLists 0.
bitLists :: Int -> [[Bool]]
bitLists n = replicateM n flags

checkLength :: Int -> Bool
checkLength n =
  let xs = bitLists n
  in all ((== n) . length) xs && length (nub xs) == 2 ^ n

-- Independent types for each column impose no equal-length condition.
allColumns :: [([Bool], [Bool])]
allColumns = [(xs,ys) | xs <- samples, ys <- samples]
  where samples = concatMap bitLists [0..3]

roundTrip :: ([Bool], [Bool]) -> Bool
roundTrip (xs,ys) = unzip (zip xs ys) == (xs,ys)

main :: IO ()
main = do
  unless (letters == "FP" && map length nums == [1,0,2] && length bools == 3)
    (fail "Check the lists")
  unless (present rows == ["Ada","Cy"] && uncurry zip columns == rows
          && uncurry zip shortColumns == [("Ada",True)])
    (fail "Check the attendance examples")
  unless (length (nub pairs) == 4 && map (\(a,b) -> [a,b]) pairs == bitLists 2
          && all checkLength [0..8])
    (fail "Check the count of Boolean values")
  let sameLength (xs,ys) = length xs == length ys
  unless (length allColumns == 225 &&
          all (\cs -> roundTrip cs == sameLength cs) allColumns)
    (fail "Check the column lengths")
  putStrLn "Four Boolean pairs. List lengths 0 to 8 checked."
  putStrLn ("Column pairs checked: " ++ show (length allColumns))
  putStrLn ("Lossless round trips: " ++ show (length (filter roundTrip allColumns)))
  putStrLn ("Present: " ++ show (present rows))
