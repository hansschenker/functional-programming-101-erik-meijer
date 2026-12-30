-- FP101x 004. Try ghci Exercises.hs, then enter main to run the checks.
-- Uses only Prelude. The last and init examples assume finite, nonempty lists.
module Main where

-- The two levels on slide 20. Only a and d are visible at the prompt.
a :: Int
a = b + c
  where
    b = 1
    c = 2

d :: Int
d = a * 2

-- Same grouping with explicit punctuation.
explicit :: Int
explicit = b + c where { b = 1; c = 2 }

-- Slide 22. Use a lowercase name, backticks and aligned local definitions.
n :: Int
n = total `div` length xs
  where
    total = 10
    xs = [1,2,3,4,5] :: [Int]

-- Slide 23. Three ways to select the last element.
lastByDrop, lastByIndex, lastByReverse :: [a] -> a
lastByDrop xs = head (drop (length xs - 1) xs)
lastByIndex xs = xs !! (length xs - 1)
lastByReverse xs = head (reverse xs)

-- Two ways to remove exactly the final element.
initByReverse, initByTake :: [a] -> [a]
initByReverse xs = reverse (tail (reverse xs))
initByTake xs = take (length xs - 1) xs

-- Generate small inputs including singletons, repetitions and negative values.
samples :: [[Int]]
samples = [xs | width <- [1..7], xs <- sequence (replicate width [-1,0,1])]

agrees :: [Int] -> Bool
agrees xs =
  all (== last xs) [lastByDrop xs, lastByIndex xs, lastByReverse xs] &&
  all (== init xs) [initByReverse xs, initByTake xs] &&
  initByTake xs ++ [lastByReverse xs] == xs

main :: IO ()
main = do
  if (a,d,explicit,n) == (3,6,3,2)
    then putStrLn "Layout and repaired script passed."
    else error "Check the two layout groups."
  case filter (not . agrees) samples of
    bad:_ -> error ("Counterexample: " ++ show bad)
    [] -> putStrLn ("Five definitions and the rejoin rule passed on " ++ show (length samples) ++ " lists.")
