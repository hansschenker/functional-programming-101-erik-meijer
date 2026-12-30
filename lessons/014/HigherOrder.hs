-- Lesson 014. Load in GHCi, try the functions, then run main to check them.
module Main where

import Control.Monad (replicateM, unless)

twice :: (a -> a) -> a -> a
twice f x = f (f x)

-- Three descriptions of each list operation. The fold versions preview Part 2.
mapC, mapR, mapFold :: (a -> b) -> [a] -> [b]
mapC f xs = [f x | x <- xs]

mapR _ []     = []
mapR f (x:xs) = f x : mapR f xs

mapFold f = foldr (\x rest -> f x : rest) []

filterC, filterR, filterFold :: (a -> Bool) -> [a] -> [a]
filterC p xs = [x | x <- xs, p x]

filterR _ [] = []
filterR p (x:xs)
  | p x       = x : filterR p xs
  | otherwise = filterR p xs

filterFold p = foldr (\x rest -> if p x then x : rest else rest) []

-- The same type as map, but it fails the identity law.
discard :: (a -> b) -> [a] -> [b]
discard _ _ = []

-- A small vocabulary for weather reports. The inputs are whole Celsius degrees.
newtype Reading = Celsius Int deriving (Eq, Show)
type Rule = Reading -> Bool

below, atLeast :: Int -> Rule
below limit (Celsius t)   = t < limit
atLeast limit (Celsius t) = t >= limit

both :: Rule -> Rule -> Rule
both p q x = p x && q x

select :: Rule -> [Int] -> [Reading]
select rule = filter rule . map Celsius

frostReadings :: [Int] -> [Reading]
frostReadings = select (below 0)

-- Independent checks. Use the Prelude as a reference for the alternatives.
lists :: [[Int]]
lists = concat [replicateM n [-1,0,1] | n <- [0..7]]

predicates :: [Int -> Bool]
predicates = [even, odd, (>0), const True, const False]

transforms :: [Int -> Int]
transforms = [id, (+1), (*2), negate]

laws :: [Int] -> Bool
laws xs =
  mapR id xs == xs &&
  twice reverse xs == xs &&
  all (\m -> m even xs == map even xs) [mapC, mapR, mapFold] &&
  all (\m -> m Celsius xs == map Celsius xs) [mapC, mapR, mapFold] &&
  and [m f xs == map f xs | f <- transforms, m <- [mapC, mapR, mapFold]] &&
  and [keep p xs == filter p xs | p <- predicates, keep <- [filterC, filterR, filterFold]] &&
  and [map f (map g xs) == map (f . g) xs
      | f <- transforms, g <- transforms] &&
  and [filter q (filter p xs) == filter (\x -> p x && q x) xs
      | p <- predicates, q <- predicates] &&
  and [filter p (map f xs) == map f (filter (p . f) xs)
      | p <- predicates, f <- transforms]

-- TU Delft HW6_Ex0. Count agreements, even for plausible wrong answers.
score :: ((Int -> Bool) -> (Int -> Int) -> [Int] -> [Int]) -> Int
score candidate = length
  [() | xs <- lists, p <- predicates, f <- transforms,
        candidate p f xs == [f x | x <- xs, p x]]

check :: String -> Bool -> IO ()
check label ok = unless ok (error label)

main :: IO ()
main = do
  let xs = [2,3,4] :: [Int]
  check "twice" (twice (*2) (3 :: Int) == 12)
  check "type alone" (discard id xs /= xs)
  check "frost" (frostReadings [-3,0,5,-1] == [Celsius (-3),Celsius (-1)])
  check "band" (select (both (atLeast 0) (below 5)) [-3,0,5,-1] == [Celsius 0])
  check "lazy prefix" (take 3 (filterR even [1..]) == [2,4,6 :: Int])
  check "HW06 a" (map even (map (+1) xs) == [False,True,False])
  check "HW06 b" (filter even (map (+1) xs) == [4])
  check "HW06 c" (map (+1) (filter even xs) == [3,5])
  check "HW06 d" (map (+1) (takeWhile even xs) == [3])
  check "definitions and laws" (length lists == 3280 && all laws lists)
  putStrLn "Definition and law checks passed on 3280 lists."
  let b = score (\p f -> filter p . map f)
      c = score (\p f -> map f . filter p)
      d = score (\p f -> map f . takeWhile p)
  check "HW06 agreement counts" ((b,c,d) == (46201,65600,32264))
  putStrLn ("HW6_Ex0 matches out of 65600 (b,c,d) = " ++ show (b,c,d))
