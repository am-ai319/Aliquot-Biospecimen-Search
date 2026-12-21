# Shor's Algorithm Assignment - Complete Solutions

## Problem 1: Classical Order Finding and Factoring

### Text Answers

**(a) Order of 10 modulo 77:**
- Answer: **r = 6**
- Verification: 10^6 mod 77 = 1

**(b) Number with odd order modulo 77:**
- Answer: **a = 23** (or a = 18)
- 23^3 mod 77 = 1, so order is 3 (odd)

**(c) Factoring 77 using a = 10:**
- 10^(r/2) = 10^3 mod 77 = 76
- (76 + 1) mod 77 = 0 ❌
- **Cannot extract factors** - unlucky choice!

**(d) Factoring 77 using a = 12:**
- Order of 12 mod 77 = 6
- 12^3 mod 77 = 34
- gcd(34-1, 77) = gcd(33, 77) = **11** ✓
- gcd(34+1, 77) = gcd(35, 77) = **7** ✓
- **Success!** 77 = 7 × 11

### Code Solutions

#### `find_order(a, n)`
```python
def find_order(a, n):
    """
    Find the order of a modulo n.
    The order r is the smallest positive integer such that a^r ≡ 1 (mod n).
    Returns None if gcd(a, n) != 1.
    """
    # Check if gcd(a, n) == 1 (use the gcd function defined earlier)
    if gcd(a, n) != 1:
        return None
    
    # Find the smallest r such that a^r ≡ 1 (mod n)
    power = a % n
    r = 1
    
    while power != 1:
        power = (power * a) % n
        r += 1
        # Safety check to avoid infinite loop
        if r > n:
            return None
    
    return r
```

#### `count_hits(n)`
```python
def count_hits(n):
    """
    Count the number of values a in [2, n-1] such that:
    1. gcd(a, n) == 1 (a and n are coprime)
    2. The order r of a modulo n is even
    3. a^(r/2) + 1 mod n != 0
    """
    hit_count = 0
    
    for a in range(2, n):
        # Skip if gcd(a, n) != 1
        if gcd(a, n) != 1:
            continue
        
        # Find the order of a modulo n
        r = find_order(a, n)
        
        # Skip if order doesn't exist or is odd
        if r is None or r % 2 == 1:
            continue
        
        # Check if a^(r/2) + 1 mod n != 0
        half_power = modular_exponentiate(a, r // 2, n)
        if (half_power + 1) % n != 0:
            hit_count += 1
    
    return hit_count
```

**Test Results:**
- count_hits(15) = 6 ✓
- count_hits(77) = 30 ✓
- count_hits(91) = 54 ✓
- count_hits(111) = 54 ✓
- count_hits(893) = 414 ✓

---

## Problem 2: Quantum Fourier Transform

### Text Answer

**(A) Superposition after measuring f(x) = 8:**

For a = 2, n = 15, order r = 4:
- 2^3 mod 15 = 8
- Solutions: x ∈ {3, 7, 11, 15}

**Answer:**
$$\\ket{\\psi} = \\frac{1}{2} \\left( \\ket{3} + \\ket{7} + \\ket{11} + \\ket{15} \\right)$$

### Code Solutions

#### `find_possible_inputs(a, n, k, m)`
```python
def find_possible_inputs(a, n, k, m):
    """
    Find all x in [1, 2^m - 1] such that a^x mod n = k.
    Returns a list in ascending order.
    """
    result = []
    
    # Find the first x where a^x mod n = k
    first_x = None
    for x in range(1, 2**m):
        if modular_exponentiate(a, x, n) == k:
            first_x = x
            break
    
    # If no solution found, return empty list
    if first_x is None:
        return result
    
    # Find the order of a modulo n
    order = None
    for r in range(1, n):
        if modular_exponentiate(a, r, n) == 1:
            order = r
            break
    
    # Generate all x values: first_x, first_x + order, first_x + 2*order, ...
    x = first_x
    while x < 2**m:
        result.append(x)
        x += order
    
    return result
```

#### `implement_seven_qubit_QFT(qc, b)`
```python
from qiskit import QuantumCircuit, QuantumRegister
from numpy import pi

def implement_seven_qubit_QFT(qc, b):
    assert len(b) == 7
    # Implement 7-qubit QFT
    # QFT works from most significant to least significant bit
    
    n = 7
    for j in range(n):
        # Apply Hadamard to qubit j
        qc.h(b[j])
        
        # Apply controlled phase rotations
        for k in range(j + 1, n):
            # Controlled-R_k gate with angle 2*pi/2^(k-j+1)
            angle = 2 * pi / (2 ** (k - j + 1))
            qc.cp(angle, b[k], b[j])
    
    # Reverse the order of qubits (swap)
    for j in range(n // 2):
        qc.swap(b[j], b[n - 1 - j])
```

---

## Problem 3: Continued Fractions

### Code Solutions

#### `get_continued_fraction(lst)`
```python
def get_continued_fraction(lst):
    assert len(lst) >= 1
    # Compute the continued fraction: 1/(a_0 + 1/(a_1 + 1/(a_2 + ... + 1/a_{n-1})))
    # Returns (numerator, denominator) as a tuple of integers.
    
    # Start from the end and work backwards
    # Base case: just 1/a_{n-1}
    numerator = 1
    denominator = lst[-1]
    
    # Work backwards through the list
    for i in range(len(lst) - 2, -1, -1):
        # Current value is 1/(a_i + num/denom)
        # = 1/((a_i * denom + num)/denom)
        # = denom/(a_i * denom + num)
        numerator, denominator = denominator, lst[i] * denominator + numerator
    
    return (numerator, denominator)
```

#### `make_continued_fraction(a, b)`
```python
def make_continued_fraction(a, b):
    assert a > 0
    assert a <= b
    # Convert fraction a/b to continued fraction representation.
    # Returns list [a_0, a_1, ..., a_{n-1}].
    
    result = []
    
    # Use Euclidean algorithm-like approach
    while a > 0:
        # a/b = 1/(b/a) = 1/(q + r/a) where b = q*a + r
        q = b // a  # quotient
        r = b % a   # remainder
        
        result.append(q)
        
        # Update for next iteration: new fraction is a/r
        b = a
        a = r
    
    return result
```

#### `extract_order(meas, m, a, n)`
```python
def extract_order(meas, m, a, n):
    # Extract the order r from a measurement using continued fraction approximation.
    # Args:
    #   meas: measurement value
    #   m: number of qubits
    #   a: base for which we want to find order
    #   n: modulus
    # Returns:
    #   The order r if found, None otherwise
    
    if meas == 0:
        return None
    
    # Compute continued fraction of meas/2^m
    cf_list = make_continued_fraction(meas, 2**m)
    
    # Try successive approximations
    for i in range(len(cf_list)):
        # Get the continued fraction approximation using first i+1 terms
        cf_approx = cf_list[:i+1]
        numerator, denominator = get_continued_fraction(cf_approx)
        
        # The denominator is a candidate for r (or a divisor of r)
        # Try r', 2r', 3r'
        for multiplier in [1, 2, 3]:
            candidate_r = multiplier * denominator
            
            # Test if a^candidate_r mod n = 1
            if modular_exponentiate(a, candidate_r, n) == 1:
                return candidate_r
    
    return None
```

---

## How to Use in Jupyter Lab

1. **Restart Kernel**: Click `Kernel` → `Restart Kernel...`
2. **Run All Cells**: Click `Run` → `Run All Cells`
3. All tests should pass! ✓

Note: For Problem 2 (QFT), you'll need to install qiskit:
```bash
pip install qiskit qiskit-aer
```
