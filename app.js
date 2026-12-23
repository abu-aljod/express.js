const express = require("express");

const app = express();

app.get('/', (req, res) => {
    res.sendFile('./views/index.html', { root: __dirname });
});

app.get('/mean', (req, res) => {
    if (!req.originalUrl.includes('?')) {
        return res.status(200).sendFile('./views/mean.html', { root: __dirname });
    }

    if (req.query.nums === undefined || req.query.nums.trim() === '') {
        console.log("You should enter numbers")
        return res.status(400).sendFile('./views/400.html', { root: __dirname });
    }

    const rawNums = req.query.nums.split(',');
    const nums = [];

    for (const val of rawNums) {
        const trimmed = val.trim();
        const num = Number(trimmed);

        if (trimmed === '' || Number.isNaN(num)) {
            console.log(`${val} is not a number`);
            return res.status(400).sendFile('./views/400.html', { root: __dirname });
        }

        nums.push(num);
    }

    const mean = nums.reduce((sum, n) => sum + n, 0) / nums.length;
    console.log('The mean is: ', mean);

    if (req.accepts(['html', 'json']) === 'json') {
        return res.json({
            operation: 'mean',
            value: mean,
        });
    }

    return res.sendFile('./views/mean.html', { root: __dirname });
});

app.get('/median', (req, res) => {
        if (!req.originalUrl.includes('?')) {
        return res.status(200).sendFile('./views/median.html', { root: __dirname });
    }

    if (req.query.nums === undefined || req.query.nums.trim() === '') {
        console.log("You should enter numbers")
        return res.status(400).sendFile('./views/400.html', { root: __dirname });
    }

    const rawNums = req.query.nums.split(',');
    const nums = [];

    for (const val of rawNums) {
        const trimmed = val.trim();
        const num = Number(trimmed);

        if (trimmed === '' || Number.isNaN(num)) {
            console.log(`${val} is not a number`);
            return res.status(400).sendFile('./views/400.html', { root: __dirname });
        }

        nums.push(num);
    }

    let median;
    const sortedNums = [...nums].sort((a, b) => a - b);

    if (sortedNums.length % 2 === 0) {
        const midNumIndex = sortedNums.length / 2;
        median = (sortedNums[midNumIndex] + sortedNums[midNumIndex - 1]) / 2;
    } else {
        median = sortedNums[Math.floor(sortedNums.length / 2)];
    }

    console.log('The median is: ', median);

    if (req.accepts(['html', 'json']) === 'json') {
        return res.json({
            operation: 'median',
            value: median,
        });
    }

    return res.sendFile('./views/median.html', { root: __dirname });
});

app.get('/mode', (req, res) => {
        if (!req.originalUrl.includes('?')) {
        return res.status(200).sendFile('./views/mode.html', { root: __dirname });
    }

    if (req.query.nums === undefined || req.query.nums.trim() === '') {
        console.log("You should enter numbers")
        return res.status(400).sendFile('./views/400.html', { root: __dirname });
    }

    const rawNums = req.query.nums.split(',');
    const nums = [];

    for (const val of rawNums) {
        const trimmed = val.trim();
        const num = Number(trimmed);

        if (trimmed === '' || Number.isNaN(num)) {
            console.log(`${val} is not a number`);
            return res.status(400).sendFile('./views/400.html', { root: __dirname });
        }

        nums.push(num);
    }

    let modes = [];
    let numsCount = new Map();

    for (const num of nums) {
        numsCount.set(num, (numsCount.get(num) || 0) + 1);
    }

    const maxCount = Math.max(...numsCount.values());

    for (const [num, count] of numsCount.entries()) {
        if (count === maxCount) {
            modes.push(num);
        }
    }

    console.log('The mode is: ', modes);

    if (req.accepts(['html', 'json']) === 'json') {
        return res.json({
            operation: 'mode',
            value: modes,
        });
    }

    return res.sendFile('./views/mode.html', { root: __dirname });
});

app.use((req, res) => {
    res.status(404).sendFile('./views/404.html', { root: __dirname });
});

if (require.main === module) {
    app.listen(3000, () => {
        console.log('You could view your website on port 3000');
    });
}

module.exports = app;