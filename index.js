const express = require("express");
const bodyParser = require("body-parser");
const supabaseClient = require("@supabase/supabase-js");
const dotenv = require("dotenv");

const app = express();
const port = process.env.PORT || 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + "/public"));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get("/", (req, res) => {
  res.sendFile("public/Home.html", { root: __dirname });
});

app.get("/api/saved-careers", async (req, res) => {
  console.log("Attempting to get saved careers");

  const { data, error } = await supabase.from("saved_careers").select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: "An error occurred when attempting to retrieve your data",
    });
  } else {
    res.json(data);
  }
});

app.post("/api/saved-careers", async (req, res) => {
  console.log("Attempting to save career");

  const title = req.body.title;
  const company = req.body.company;
  const location = req.body.location;
  const category = req.body.category;
  const jobUrl = req.body.job_url;

  if (typeof title !== "string" || title.trim() === "" || title.length > 200) {
    res.statusCode = 400;
    res.json({
      message: "A valid job title is required",
    });
    return;
  }
  const fields = [company, location, category, jobUrl];

  if (
    fields.some(
      (field) =>
        field != null && (typeof field !== "string" || field.length > 2000),
    )
  ) {
    return res.status(400).json({
      message: "Invalid career information",
    });
  }

  const { data, error } = await supabase
    .from("saved_careers")
    .insert([
      {
        title: title,
        company: company,
        location: location,
        category: category,
        job_url: jobUrl,
      },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: "An error occurred when attempting to save your data",
    });
  } else {
    res.json(data);
  }
});

app.get("/api/jobs", async (req, res) => {
  try {
    const search = req.query.q || "software";

    const response = await fetch(
      `https://api.yubhub.co/search?q=${encodeURIComponent(search)}`,
    );

    if (!response.ok) {
      throw new Error("Unable to retrieve jobs");
    }

    const data = await response.json();
    res.json(data.data.jobs);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Unable to retrieve jobs",
    });
  }
});

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});
