-- FP101x lesson 006. Load this file in GHCi, try :type (mult 2 3), then run main.
module Main where

import Control.Monad (replicateM, unless)
import Data.Char (isDigit)

-- Slides 11–14. The apostrophe is part of a different name.
add :: (Int, Int) -> Int
add (x, y) = x + y

zeroto :: Int -> [Int]
zeroto n = [0..n]

add' :: Int -> Int -> Int
add' x y = x + y

increment :: Int -> Int
increment = add' 1

-- Supply the first two arguments and give the returned function a name.
mult :: Int -> Int -> Int -> Int
mult x y z = x * y * z

timesSix :: Int -> Int
timesSix = mult 2 3

-- Hutton 2e, section 4.8, exercise 7. Same three stages, all visible.
multLambda :: Int -> Int -> Int -> Int
multLambda = \x -> (\y -> (\z -> x * y * z))

-- Equal opportunities for numbers, characters and other element types.
firstFive, afterFive :: [a] -> [a]
firstFive = take 5
afterFive = drop 5

-- Selected exercises in section 3.11. Use add3 to keep the slide name add.
add3 :: Int -> Int -> Int -> Int
add3 x y z = x + y + z

copy :: a -> (a, a)
copy x = (x, x)

apply :: (a -> b) -> a -> b
apply f x = f x

second :: [a] -> a
second xs = head (tail xs)  -- Needs at least two elements.

swap :: (a, b) -> (b, a)
swap (x, y) = (y, x)

pair :: a -> b -> (a, b)
pair x y = (x, y)

twice :: (a -> a) -> a -> a
twice f x = f (f x)

-- Each test compares results on inputs. Functions have no general Eq instance.
checkPair :: (Int, Int) -> Bool
checkPair p@(x, y) =
  add p == add' x y && curry add x y == add' x y && uncurry add' p == add p

checkTriple :: (Int, Int, Int) -> Bool
checkTriple (x, y, z) =
  let withX = mult x
      withXY = withX y
  in withXY z == multLambda x y z && ((mult x) y) z == x * y * z

checkList :: [Int] -> Bool
checkList xs =
  firstFive xs ++ afterFive xs == xs &&
  length (firstFive xs) == min 5 (length xs) &&
  map (increment . timesSix) xs == [6*x + 1 | x <- xs]

main :: IO ()
main = do
  let inputs = [-5..5]
      pairs = [(x,y) | x <- inputs, y <- inputs]
      triples = [(x,y,z) | x <- inputs, y <- inputs, z <- inputs]
      lists = concat [replicateM n [-1,0,1] | n <- [0..7]]
  unless (all checkPair pairs && all checkTriple triples && all checkList lists)
    (fail "Check the pair, triple and list examples")
  unless (map isDigit "A7" == [False,True] && zeroto 3 == [0,1,2,3] &&
          zeroto (-1) == [] && map timesSix [1,2,4] == [6,12,24] &&
          map firstFive ["functional","Haskell","Rx"] == ["funct","Haske","Rx"] &&
          map afterFive ["functional","Haskell","Rx"] == ["ional","ll",""] &&
          (increment . timesSix) 4 == 25 && (timesSix . increment) 4 == 30)
    (fail "Check the examples from the lesson")
  unless (add3 2 3 4 == 9 && copy True == (True,True) &&
          apply (twice increment) 10 == 12 && second "FP" == 'P' &&
          swap (pair True 'F') == ('F',True))
    (fail "Check the exercises")
  putStrLn ("Pairs checked: " ++ show (length pairs))
  putStrLn ("Triples checked: " ++ show (length triples))
  putStrLn ("Lists checked: " ++ show (length lists))
  print (map timesSix [1,2,4])
