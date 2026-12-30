-- FP101x 003. Load with ghci FirstSteps.hs, or run with runghc FirstSteps.hs.
-- Only Prelude is needed. Try the expressions in GHCi before running main.
module Main where

xs :: [Int]
xs = [1,2,3,4,5]

double :: Int -> Int
double x = 2 * x

checks :: [(String, Bool)]
checks =
  [ ("arithmetic",           2 + 3 * 4 == (14 :: Int))
  , ("parentheses",          (2 + 3) * 4 == (20 :: Int))
  , ("square root",          sqrt (3^(2::Int) + 4^(2::Int)) == (5 :: Double))
  , ("first value",          head xs == 1)
  , ("remaining list",       tail xs == [2,3,4,5])
  , ("index from zero",      xs !! 2 == 3)
  , ("take",                 take 3 xs == [1,2,3])
  , ("drop",                 drop 3 xs == [4,5])
  , ("length",               length xs == 5)
  , ("sum",                  sum xs == 15)
  , ("product",              product xs == 120)
  , ("append",               [1,2,3] ++ [4,5] == xs)
  , ("reverse",              reverse xs == [5,4,3,2,1])
  , ("nested application",   head (tail xs) == 2)
  , ("one-element list",     take 1 xs == [head xs])
  , ("short input",          take 1 ([] :: [Int]) == [])
  , ("finite demand",        take 3 [1..] == take 3 xs)
  , ("application first",    double 3 + 4 == 10)
  , ("grouped argument",     double (3 + 4) == 14)
  , ("two arguments",        max 3 4 == (max 3) (4 :: Int))
  , ("computed argument",    max 3 (succ 4) == (5 :: Int))
  , ("multiplication",       double 3 * succ 4 == 30)
  , ("composition",          (double . succ) 4 == double (succ 4))
  ]

-- Optional further practice. Can you find a cut that loses an element?
rejoins :: Int -> [Int] -> Bool
rejoins n ys = take n ys ++ drop n ys == ys

-- Every list of length 0 through 7 over {-1,0,1}, at ten cut positions.
cases :: [(Int, [Int])]
cases = [(n,ys) | size <- [0..7], ys <- sequence (replicate size [-1,0,1]), n <- [-1..8]]

main :: IO ()
main = do
  case [label | (label,ok) <- checks, not ok] of
    [] -> putStrLn (show (length checks) ++ " examples passed.")
    failures -> error ("Check these examples: " ++ show failures)
  case [(n,ys) | (n,ys) <- cases, not (rejoins n ys)] of
    [] -> putStrLn (show (length cases) ++ " take/drop checks passed.")
    bad:_ -> error ("Counterexample: " ++ show bad)
