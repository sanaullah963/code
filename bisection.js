// wee need 
// a,b,m,f(a),f(b),f(m)
//f(a) * f(m) < 0  b=m || f(b) * fm < 0 a=m

function f(x) {
  // Example function: f(x) = x^2 - 2
  return x * x - 2;
}

function bisection(a, b, iterations) {
  // f(a) * f(b) >= 0 => No root in this interval
  if (f(a) * f(b) >= 0) {
    console.log("No root in this interval");
    return null;
  }

  console.log("Iter\t a\t\t b\t\t m\t\t f(m)");

  for (let i = 1; i <= iterations; i++) {
    let m = (a + b) / 2;
    let fm = f(m);

    console.log(
      `${i}\t ${a.toFixed(6)}\t ${b.toFixed(6)}\t ${m.toFixed(
        6
      )}\t ${fm.toFixed(6)}`
    );

    
    if (f(a) * fm < 0) {
      b = m;
    } else {
      a = m;
    }
  }

  return (a + b) / 2; // Final approximation
}

// Example usage:
let root = bisection(1, 2, 5); // run for 20 iterations
console.log("\nApproximate Root:", root);
