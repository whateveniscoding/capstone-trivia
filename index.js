import express from "express";
import axios from "axios";
import bodyParser from "body-parser";


const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

var correctAnswer = "";
var correctCount = 0;
var incorrectCount = 0;


app.get("/", async (req, res) => {
        var data = await axios.get("https://opentdb.com/api.php?amount=1")
        data = data.data.results;
        var mult_ans = [];
        correctAnswer = data[0]['correct_answer'];

        mult_ans.push(data[0]['correct_answer']);
        mult_ans = mult_ans.concat(data[0]['incorrect_answers']);
        for (var i = mult_ans.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = mult_ans[i];
        mult_ans[i] = mult_ans[j];
        mult_ans[j] = temp;
        }
        console.log(JSON.stringify(data[0]));
        res.render("index.ejs", {
            data: data,
            type: data[0]['type'],
            answers: mult_ans
        });
    }
)

app.post("/submit", async (req, res) =>{
   var evaluation = "";
   var evalColor = "";
   if(req.body.chosenAnswer == correctAnswer){
    evaluation = "correct";
    evalColor = "chartreuse"
    correctCount++;
   }else{
    evaluation = "incorrect";
    evalColor = "red";
    incorrectCount++;
   }
   console.log(correctAnswer);
  try{
        var data = await axios.get("https://opentdb.com/api.php?amount=1")
        data = data.data.results;
        var mult_ans = [];
        correctAnswer = data[0]['correct_answer'];

        mult_ans.push(data[0]['correct_answer']);
        mult_ans = mult_ans.concat(data[0]['incorrect_answers']);
        for (var i = mult_ans.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = mult_ans[i];
        mult_ans[i] = mult_ans[j];
        mult_ans[j] = temp;
        }
        console.log(JSON.stringify(data[0]));
        res.render("index.ejs", {
            data: data,
            type: data[0]['type'],
            answers: mult_ans,
            evaluation: evaluation,
            evalColor: evalColor,
            correctCount: correctCount,
            incorrectCount: incorrectCount

        });
    } catch (error){
        res.render("index.ejs", {
            data: data,
            type: data[0]['type'],
            answers: mult_ans
        })

    }
})

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});