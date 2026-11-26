function memoize(fn){
    const cache = {};
    return function (n){
        const key = `${n}`;
        if(key in cache){
            console.log(`from cache ${key}`);
            return cache[key];
        }
        const res = fn(n);
        cache[key] = res;
        return res;
    }
}

const factorial = memoize(function(n){
    if(n <= 1){
        return 1;
    }
    return n * factorial(n - 1);
})

const fib = memoize(function(n){
    if(n <= 1){
        return 1;
    }
    return n * factorial(n - 1);
})

console.log(factorial(2));
console.log(factorial(3));
console.log(factorial(5));