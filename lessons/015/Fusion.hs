-- Compile this small module in isolation to inspect GHC's fold/build rule.
module Fusion (sumSquares, sumSquaresFused) where

sumSquares :: [Int] -> Int
sumSquares xs = foldr (+) 0 (map (\x -> x * x) xs)

sumSquaresFused :: [Int] -> Int
sumSquaresFused = foldr (\x rest -> x * x + rest) 0
