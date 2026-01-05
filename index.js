var express = require("express");
var bodyparser = require("body-parser");
var mysql = require("mysql");
var util = require("util");
var app = express();

app.use(bodyparser.urlencoded({ extended: true }));
app.set("view engine", "ejs");

var conn = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "crud_operation"
});

var exe = util.promisify(conn.query).bind(conn);

// Home Page
app.get("/", function (req, res) {
    res.render("home.ejs");
});

// Save Application
app.post("/save_application", async function (req, res) {
    var d = req.body;
    var sql = `INSERT INTO job_applications (applicant_name, position, application_date, status, remarks)
               VALUES ('${d.applicant_name}', '${d.position}', '${d.application_date}', '${d.status}', '${d.remarks}')`;
    await exe(sql);
    res.redirect("/application_list");
});

// List Applications
app.get("/application_list", async function (req, res) {
    var sql = `SELECT * FROM job_applications`;
    var applications = await exe(sql);
    res.render("application_list.ejs", { applications });
});

// Edit Application
app.get("/edit_application/:id", async function (req, res) {
    var id = req.params.id;
    var sql = `SELECT * FROM job_applications WHERE j_id = '${id}'`;
    var info = await exe(sql);
    res.render("edit_application.ejs", { info });
});

// Update Application
app.post("/update_application", async function (req, res) {
    var d = req.body;
    var sql = `UPDATE job_applications SET 
        applicant_name = '${d.new_applicant_name}',
        position = '${d.new_position}',
        application_date = '${d.new_application_date}',
        status = '${d.new_status}',
        remarks = '${d.new_remarks}'
        WHERE j_id = '${d.j_id}'`;
    await exe(sql);
    res.redirect("/application_list");
});

// Delete Application
app.get("/delete_application/:id", async function (req, res) {
    var id = req.params.id;
    var sql = `DELETE FROM job_applications WHERE j_id = '${id}'`;
    await exe(sql);
    res.redirect("/application_list");
});

app.listen(1000);
