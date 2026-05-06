// 1
function Numbers(a, b) {
    
    if (a === b) {
        return 0;
    }
    
    return a > b ? 1 : -1
}
console.log(Numbers(-1, 1));

// 2
function Factorial(x) {
    let result = 1;
    for(i = 1; i <= x; i++) {
        result *= i;
    }
    return result;
}
console.log(Factorial(6));

// 3 
function CombinNumbers(a, b, c) {
    let result = String(a) + String(b) + String(c);
    return result;
}
console.log(CombinNumbers(5, 1, 9));

// 4
function Area(a, b) {
    if (arguments[1] === undefined) {
        return a * a;
    }
    else {
        return a * b;
    }
}
console.log(Area(9, 3));
console.log(Area(8));

// 5
function PerfectNumber(x) {
    let devidersSum = 0;
    for(i = 1; i < x; i++) {
        if (x % i === 0) {
            devidersSum += i;
        }
    }

    return x === devidersSum ? true : false;
}
console.log(PerfectNumber(28));

// 6
function PerfectNumbersRange(a, b) {
    let max = a > b ? a : b;
    let min = a > b ? b : a;

    let perfectNumbers = [];
    for(i = min; i <= max; i++) {
        if(PerfectNumber(i)) {
            perfectNumbers.push(i);
        }
    }

    console.log(...perfectNumbers);
}
PerfectNumbersRange(1, 1000);

// 7
function Time(h, m, s) {
    if (arguments[1] === undefined) {
        m = "00"
    }

    if (arguments[2] === undefined) {
        s = "00"
    }

    console.log(`${String(h)}:${String(m)}:${String(s)}`);
}
Time(10, undefined , 52);

// 8
function TimeToSeconds(h, m, s) {
    return (h * 60 * 60) + (m * 60) + s;
}
console.log(TimeToSeconds(10, 45, 31));

// 9
function SecondsToTime(s) {
    let hour = Math.floor(s / 60 / 60);
    let min =  Math.floor((s - (hour * 60 * 60)) / 60);
    let sec = s - (hour * 60 * 60) - (min * 60);
    console.log(`${hour}:${min}:${sec}`);
}
SecondsToTime(57371);
    
// 10
function Dates(h1, m1, s1, h2, m2, s2) {
    let dateSec1 = TimeToSeconds(h1, m1, s1);
    let dateSec2 = TimeToSeconds(h2, m2, s2);
    let diff = dateSec2 - dateSec1;

    if (diff < 0) {
        diff *= -1;
    }

    return SecondsToTime(diff);
}
Dates(11, 51, 32, 7, 24, 9);


