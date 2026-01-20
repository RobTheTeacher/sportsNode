const http = require("http")
const fs = require("fs")
const url = require("url")
const teams = require("./data/data.js")

const footer = (type = '') => {
    return `<h1>Here is my ${type} footer</h1>`
}
http.createServer((req, res) => {
    res.writeHead(200, "Here we are", { "Content-type": "text/html" })
    res.write("<h1>Sports</h1>")
    const address = (url.parse(req.url, true))
    console.log(address)
    const path = address.pathname
    if (path === "/") {

        fs.readFile("./content/sport.html", (err, data) => {
            if (data)
                res.write(data)
            else {
                res.write("Oops")
                return
            }
            res.write(footer('home'))
            res.end()
        })
    }

    if (path.includes('/cricket')) {

        fs.readFile("./content/cricket.html", (err, data) => {
            res.write(data)
            const queries = address.query;
            console.log(queries)
            if (queries.type === "test") {
                res.write("Best sport in the world")
            }
            if (queries.type === "odi") {
                teams.forEach(team =>  {
                    res.write(`<h3><a href="/cricket?team=${team.team.toLowerCase()}"> Name: ${team.team}</a></h3>`)
                    
                    res.write(`<h4>World ranking: ${team.ranking}</h3>`)
                })
            }

            if(queries.team) {
                //res.write(teams.queries[team].toLowerCase().description)
                const thisteam = queries.team
                const side = teams.filter(team => team.team.toLowerCase() === thisteam)
                res.write(`<h4>${side[0].description}</h4>`)
            }
            res.write(footer("cricket"))
            res.end()
        })
    }

    if (path.includes('/tennis')) {
        fs.readFile("./content/tennis.txt", (err, data) => {
            res.write(data)
            res.end()
        })
    }


}).listen(3000, () => console.log("listening on 3000"))