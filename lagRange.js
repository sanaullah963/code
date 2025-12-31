function lagrangeInterpolation(xValues, yValues, x) {
    let result = 0;
    let n = xValues.length;

    for (let i = 0; i < n; i++) {
        let term = yValues[i];//item =y0,y1,y2......

        for (let j = 0; j < n; j++) {
            if (j !== i) {
                term *= (x - xValues[j]) / (xValues[i] - xValues[j]);
            }
        }

        result += term;
    }
 
    return result;
}

// উদাহরণ:
let xPoints = [1, 2, 3];
let yPoints = [2, 3, 5];

console.log(lagrangeInterpolation(xPoints, yPoints, 2.5));
