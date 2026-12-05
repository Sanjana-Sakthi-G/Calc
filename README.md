# Ex.06 Design of a Standard Calculator
## Date:05.12.2026
## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
HTML PROGRAM

<html>
    <head>
        <title> Calculator </title>
        <link href="calc.css" rel="stylesheet">
        <script src="calc.js"></script>
    </head>
    <body>
        <nav>
                Sanjana Sakthi G (26002950)
        </nav>
        <div class="calc">
            <input type="text" id="display" disabled>
            <br><br>
            <div class="paernt">
                <div class="f_row">
                    <button onclick="calc(1)">1</button>
                    <button onclick="calc(2)">2</button>
                    <button onclick="calc(3)">3</button>
                    <button onclick="calc('+')">+</button>
                    <br><br>
                </div>
                <div class="s-row">
                    <button onclick="calc(4)">4</button>
                    <button onclick="calc(5)">5</button>
                    <button onclick="calc(6)">6</button>
                    <button onclick="calc('-')">-</button>
                    <br><br>
                </div>
                <div class="t-row">
                    <button onclick="calc(7)">7</button>
                    <button onclick="calc(8)">8</button>
                    <button onclick="calc(9)">9</button>
                    <button onclick="calc('*')">*</button>
                    <br><br>
                </div>
                <div class="f-row">
                    <button onclick="ClearDisplay()">AC</button>
                    <button onclick="calc(0)">0</button>
                    <button onclick="result('=')">=</button>
                    <button onclick="calc('/')">/</button>
                </div>
        </div>
    </body>
</html>

CSS PROGRAM

body
{
    background-color: gray;
}
nav
{
    position:fixed;
    background-color: white;
    top:0%;
    left:0;
    right:0;
    color: black;
    width: 100%;
    text-align: center;
    
}
.calc
{
    border-style: solid;
    width: 17%;
    padding: 10px;
    text-align: center;
    background-color: black;
}
.parent
{
    display: flex;
}
.f_row
{
    display: flex;
    justify-content: space-evenly;
    margin: 5px;
}
.s-row
{
    display: flex;
    justify-content: space-evenly;
    margin: 5px;
}
.t-row
{
    display: flex;
    justify-content: space-evenly;
    margin: 5px;
}
.f-row
{
    display: flex;
    justify-content: space-evenly;
    margin: 5px;
}

JAVASCRIPT PROGRAM 

function calc(val) 
{
    document.getElementById("display").value += val;
}
function result()
{
    document.getElementById("display").value = eval(document.getElementById("display").value);
}
function ClearDisplay() 
{
    document.getElementById("display").value = "";
}
```

## OUTPUT:

![alt text](image.png)

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
