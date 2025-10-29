import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const port = 3100;

const config = {
    headers: {
        'x-rapidapi-host': 'animedb1.p.rapidapi.com',
        'x-rapidapi-key': 'YOUR_API_KEY'
    }
};


app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", async (req, res) => {
    try {
        const page = req.query.page || 1;
        const result = await axios.get(`https://animedb1.p.rapidapi.com/top/characters?page=${page}`, config);
        const heroList = result.data.data;
        const pagination = result.data.pagination;
        res.render("index.ejs", {
            hero: heroList,
            currentPage: pagination.current_page,
            hasNext: pagination.has_next_page,
            lastPage: pagination.last_visible_page,
        });
    }
    catch (err) {
        res.send("Error fetching data: " + err.message);
    }
})




app.listen(port, () => {
    console.log("Server running on port " + port);
})  