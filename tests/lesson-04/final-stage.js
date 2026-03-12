function findPairsDivisibleBy17(){
    let cnt = 0;
    for(let i = 1; i <= 100; i++){
        for(let j = i + 1; j <= 100; j++){
            if (((i + j) % 17) === 0) {
                cnt++
                console.log(`(${i} ${j}) = ${i+j}`);
            }
        }

    }
    console.log(`Tổng cộng: ${cnt} cặp`);
}

findPairsDivisibleBy17()