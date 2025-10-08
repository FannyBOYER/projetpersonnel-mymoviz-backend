const express = require('express');
const router = express.Router();

router.get('/movies', (req, res) => {
    fetch(`https://api.themoviedb.org/3/trending/movie/week?api_key=${process.env.API_KEY}`)
        .then(response => response.json())
        .then(data => {
            console.log(data)
            res.json({movies : data.results})
        })
})

module.exports = router;
