-- Save the first two definitions in test.hs and start ghci test.hs.
double x = x + x
quadruple x = double (double x)

-- Add these two definitions, save again, and enter :reload in GHCi.
-- Use nonnegative inputs for factorial and nonempty lists of Int for average.
factorial n = product [1..n]
average ns = sum ns `div` length ns
