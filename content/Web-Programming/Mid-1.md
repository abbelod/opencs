+++
date = '2026-02-26T12:00:50+05:00'
draft = false
title = 'Mid 1'
+++


# 🔹 1. What is HTML?

HTML stands for **HyperText Markup Language**.

- It is **not a programming language**
    
- It is a **markup language**
    
- Used to structure content on web pages
    
- Uses **tags**
    

Example:

```html
<!DOCTYPE html>
<html>
<head>
    <title>My Page</title>
</head>
<body>
    <h1>Hello World</h1>
    <p>This is a paragraph.</p>
</body>
</html>
```

---

# 🔹 2. Basic Structure of an HTML Document (VERY IMPORTANT FOR EXAM)

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Page Title</title>
</head>
<body>
    Content goes here
</body>
</html>
```

### Explain Each Part:

|Tag|Purpose|
|---|---|
|`<!DOCTYPE html>`|Tells browser this is HTML5|
|`<html>`|Root element|
|`<head>`|Metadata (not visible content)|
|`<title>`|Page title (tab name)|
|`<meta>`|Character encoding, viewport, etc|
|`<body>`|Visible content|

---

# 🔹 3. Common HTML Tags (Must Know)

### 🔸 Headings

```html
<h1>Largest</h1>
<h2></h2>
...
<h6>Smallest</h6>
```

---

### 🔸 Paragraph

```html
<p>This is text</p>
```

---

### 🔸 Line Break & Horizontal Line

```html
<br>
<hr>
```

---

### 🔸 Links (Anchor Tag)

```html
<a href="https://google.com">Visit Google</a>
```

Important attributes:

- `href`
    
- `target="_blank"`
    

---

### 🔸 Images

```html
<img src="image.jpg" alt="description" width="200">
```

Important attributes:

- `src`
    
- `alt`
    
- `width`
    
- `height`
    

---

### 🔸 Lists

#### Unordered List

```html
<ul>
  <li>Item 1</li>
  <li>Item 2</li>
</ul>
```

#### Ordered List

```html
<ol>
  <li>Item 1</li>
</ol>
```

---

# 🔹 4. Block vs Inline Elements (Very Important Theory)

### 🔸 Block Elements

- Take full width
    
- Start on new line
    

Examples:

- `<div>`
    
- `<p>`
    
- `<h1>`
    
- `<ul>`
    

---

### 🔸 Inline Elements

- Take only needed width
    
- Stay in same line
    

Examples:

- `<span>`
    
- `<a>`
    
- `<img>`
    
- `<strong>`
    

---

# 🔹 5. Div vs Span (Common Exam Question)

|`<div>`|`<span>`|
|---|---|
|Block element|Inline element|
|Used for layout|Used for styling small parts|
|Takes full width|Takes only required width|

---

# 🔹 6. Forms (EXTREMELY IMPORTANT FOR EXAM)

```html
<form action="submit.php" method="POST">
    <input type="text" name="username">
    <input type="password">
    <input type="submit" value="Login">
</form>
```

### Important Input Types:

|Type|Purpose|
|---|---|
|text|Text input|
|password|Hidden input|
|email|Email validation|
|number|Numbers|
|radio|Single choice|
|checkbox|Multiple choice|
|submit|Submit button|

---

### GET vs POST (VERY COMMON QUESTION)

|GET|POST|
|---|---|
|Data in URL|Data in body|
|Less secure|More secure|
|Limited length|No size limit|
|Used for search|Used for login/forms|

---

# 🔹 7. Semantic HTML (Important in Modern Exams)

Semantic tags give meaning:

|Tag|Meaning|
|---|---|
|`<header>`|Top section|
|`<nav>`|Navigation|
|`<section>`|Section|
|`<article>`|Independent content|
|`<footer>`|Bottom section|

---

# 🔹 8. Tables

```html
<table border="1">
  <tr>
    <th>Name</th>
    <th>Age</th>
  </tr>
  <tr>
    <td>Ali</td>
    <td>20</td>
  </tr>
</table>
```

Important tags:

- `<table>`
    
- `<tr>`
    
- `<th>`
    
- `<td>`
    

---

# 🔹 9. HTML Attributes

Syntax:

```html
<tag attribute="value">
```

Examples:

- `id`
    
- `class`
    
- `style`
    
- `href`
    
- `src`
    
- `name`
    

---

# 🔹 10. id vs class (Exam Favorite)

|id|class|
|---|---|
|Unique|Can repeat|
|One per page|Many allowed|
|Used for JS/CSS|Used for grouping|

---

# 🔹 11. Self-Closing Tags

- `<br>`
    
- `<hr>`
    
- `<img>`
    
- `<input>`
    
- `<meta>`
    

---

# 🔥 Now Let’s Test You (Exam Style)

Answer these:

1. What is difference between HTML and XHTML?
    
2. What is semantic HTML?
    
3. Difference between id and class?
    
4. What happens if we don’t write `<!DOCTYPE html>`?
    
5. What is difference between `<div>` and `<section>`?
    
6. Explain GET vs POST.
    
7. What is purpose of alt attribute in img?
    
8. Write HTML code to create:
    
    - A heading
        
    - A paragraph
        
    - A link that opens in new tab
        
    - An ordered list with 3 items
        


---

# 🔵 1. What is CSS?

CSS = **Cascading Style Sheets**

- Used to style HTML
    
- Controls layout, colors, spacing, fonts
    
- Separates content (HTML) from design (CSS)
    

---

# 🔵 2. Ways to Add CSS (VERY COMMON EXAM QUESTION)

## 🔹 1. Inline CSS

```html
<p style="color: red;">Hello</p>
```

- Applied directly to element
    
- Not recommended for large projects
    

---

## 🔹 2. Internal CSS

```html
<style>
p {
  color: red;
}
</style>
```

- Written inside `<head>`
    
- Affects only that page
    

---

## 🔹 3. External CSS (BEST PRACTICE)

```html
<link rel="stylesheet" href="style.css">
```

style.css:

```css
p {
  color: red;
}
```

✔ Most used in real projects  
✔ Clean and reusable

---

# 🔵 3. Basic CSS Syntax

```css
selector {
    property: value;
}
```

Example:

```css
h1 {
    color: blue;
    font-size: 30px;
}
```

- `h1` → selector
    
- `color` → property
    
- `blue` → value
    

---

# 🔵 4. Selectors (VERY IMPORTANT)

## 🔹 Element Selector

```css
p {
  color: red;
}
```

---

## 🔹 ID Selector

```css
#main {
  background-color: yellow;
}
```

Used like:

```html
<div id="main"></div>
```

---

## 🔹 Class Selector

```css
.box {
  border: 1px solid black;
}
```

Used like:

```html
<div class="box"></div>
```

---

## 🔹 Group Selector

```css
h1, h2, p {
  color: blue;
}
```

---

## 🔹 Universal Selector

```css
* {
  margin: 0;
}
```

---

## 🔹 Descendant Selector

```css
div p {
  color: red;
}
```

Targets `<p>` inside `<div>`

---

# 🔵 5. Colors in CSS

```css
color: red;
color: #ff0000;
color: rgb(255, 0, 0);
```

---

# 🔵 6. Background

```css
background-color: lightblue;
background-image: url("image.jpg");
background-repeat: no-repeat;
background-size: cover;
```

---

# 🔵 7. Text Styling

```css
text-align: center;
text-decoration: underline;
text-transform: uppercase;
line-height: 1.5;
letter-spacing: 2px;
```

---

# 🔵 8. Fonts

```css
font-family: Arial, sans-serif;
font-size: 20px;
font-weight: bold;
font-style: italic;
```

Shortcut:

```css
font: italic bold 20px Arial;
```

---

# 🔵 9. Box Model (EXTREMELY IMPORTANT 🔥)

Every element is a box:

```
Margin
  Border
    Padding
      Content
```

Example:

```css
div {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  margin: 10px;
}
```

### Total width calculation (Exam Question):

```
Total width = width + padding + border
= 200 + 40 + 10
= 250px
```

(20 padding left + 20 right = 40  
5 border left + 5 right = 10)

---

## 🔹 box-sizing

```css
box-sizing: border-box;
```

Makes width include padding and border.

VERY IMPORTANT in modern layouts.

---

# 🔵 10. Display Property

## 🔹 block

Takes full width  
Example: div, p

## 🔹 inline

Takes only required width  
Example: span, a

## 🔹 inline-block

- Stays inline
    
- But allows width & height
    

```css
display: inline-block;
```

---

# 🔵 11. Positioning (MEDIOCRE LEVEL)

## 🔹 static (default)

Normal flow

## 🔹 relative

Moves relative to original position

```css
position: relative;
top: 10px;
left: 20px;
```

---

## 🔹 absolute

Relative to nearest positioned parent

```css
position: absolute;
top: 0;
right: 0;
```

---

## 🔹 fixed

Fixed to screen

```css
position: fixed;
top: 0;
```

---

# 🔵 12. Overflow

```css
overflow: hidden;
overflow: scroll;
overflow: auto;
```

---

# 🔵 13. Float (Old Layout Method)

```css
float: left;
float: right;
```

Clear float:

```css
clear: both;
```

---

# 🔵 14. Flexbox (VERY IMPORTANT MODERN CSS 🔥)

```css
.container {
  display: flex;
}
```

## Main Properties:

```css
display: flex;
justify-content: center;
align-items: center;
flex-direction: row;
gap: 10px;
```

### justify-content

Controls horizontal alignment

### align-items

Controls vertical alignment

---

Example:

```css
.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
```

---

# 🔵 15. CSS Specificity (VERY COMMON THEORY)

Priority:

1. Inline style
    
2. ID
    
3. Class
    
4. Element
    

Example:

```css
#id { color: red; }
.class { color: blue; }
p { color: green; }
```

ID wins.

---

# 🔥 Exam Practice Questions

Answer these:

1. What is difference between inline, block and inline-block?
    
2. Explain CSS box model.
    
3. What is difference between relative and absolute positioning?
    
4. What is specificity?
    
5. What does `box-sizing: border-box` do?
    
6. Write CSS to center a div using flexbox.
    
7. If width is 300px, padding 20px, border 5px — what is total width?
    


---

# 🟡 1. What is JavaScript?

- Programming language for the web
    
- Makes pages interactive
    
- Runs in the browser
    
- Can also run on server (like Node.js)
    

HTML → Structure  
CSS → Styling  
JavaScript → Behavior

---

# 🟡 2. Ways to Add JavaScript

## 🔹 Inline

```html
<button onclick="alert('Hello')">Click</button>
```

Not recommended for large apps.

---

## 🔹 Internal

```html
<script>
  alert("Hello");
</script>
```

Usually placed before `</body>`

---

## 🔹 External (BEST PRACTICE)

```html
<script src="script.js"></script>
```

---

# 🟡 3. Variables (Very Important)

## 🔹 var (old)

## 🔹 let (block scoped)

## 🔹 const (cannot reassign)

```javascript
let age = 20;
const name = "Ali";
```

Exam Question:  
Difference between `let` and `var`?

- `var` → function scoped
    
- `let` → block scoped
    
- `let` safer
    

---

# 🟡 4. Data Types

Primitive:

- Number
    
- String
    
- Boolean
    
- Undefined
    
- Null
    

```javascript
let x = 10;
let name = "Ali";
let isStudent = true;
```

---

# 🟡 5. Operators

Arithmetic:

```javascript
+ - * / %
```

Comparison:

```javascript
==   // value only
===  // value + type (IMPORTANT)
```

Example:

```javascript
5 == "5"   // true
5 === "5"  // false
```

Always prefer `===`

---

# 🟡 6. Conditional Statements

```javascript
if (age > 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}
```

---

# 🟡 7. Loops

## For loop

```javascript
for (let i = 0; i < 5; i++) {
  console.log(i);
}
```

## While loop

```javascript
while (x > 0) {
  x--;
}
```

---

# 🟡 8. Functions

```javascript
function greet(name) {
  return "Hello " + name;
}
```

Arrow function:

```javascript
const greet = (name) => {
  return "Hello " + name;
};
```

Short version:

```javascript
const greet = name => "Hello " + name;
```

---

# 🟡 9. Arrays

```javascript
let arr = [1, 2, 3];
```

Common methods:

```javascript
arr.push(4);
arr.pop();
arr.length;
```

---

# 🟡 10. Objects

```javascript
let person = {
  name: "Ali",
  age: 20
};

console.log(person.name);
```

---

# 🟡 11. DOM (VERY VERY IMPORTANT 🔥)

DOM = Document Object Model

Used to access HTML elements.

## 🔹 Selecting Elements

```javascript
document.getElementById("id");
document.getElementsByClassName("class");
document.querySelector(".class");
document.querySelector("#id");
```

Best modern method → `querySelector`

---

## 🔹 Changing Content

```javascript
document.getElementById("demo").innerHTML = "Hello";
```

---

## 🔹 Changing CSS

```javascript
document.getElementById("demo").style.color = "red";
```

---

# 🟡 12. Events (VERY COMMON EXAM QUESTION)

Examples:

- click
    
- submit
    
- change
    
- keyup
    
- mouseover
    

Example:

```javascript
document.getElementById("btn").addEventListener("click", function() {
  alert("Button clicked");
});
```

---

# 🟡 13. Form Validation (Exam Favorite 🔥)

Example:

```javascript
function validate() {
  let name = document.getElementById("name").value;

  if (name === "") {
    alert("Name cannot be empty");
    return false;
  }
}
```

In HTML:

```html
<form onsubmit="return validate()">
```

If function returns false → form not submitted.

---

# 🟡 14. setTimeout & setInterval

```javascript
setTimeout(function() {
  alert("Hello");
}, 2000);
```

After 2 seconds.

---

# 🟡 15. JSON (Basic Knowledge)

JavaScript Object Notation

```javascript
let data = '{"name":"Ali"}';
let obj = JSON.parse(data);
```

---

# 🟡 16. Local Storage (Intermediate Level)

```javascript
localStorage.setItem("name", "Ali");
localStorage.getItem("name");
```

Stores data in browser.

---

# 🔥 VERY COMMON THEORY QUESTIONS

1. Difference between `==` and `===`
    
2. Difference between `var`, `let`, `const`
    
3. What is DOM?
    
4. What is event bubbling?
    
5. What is form validation?
    
6. What is difference between null and undefined?
    
7. What is difference between innerHTML and textContent?
    

---

# 🔥 Mini Practical Question

Write JavaScript to:

1. Change paragraph text when button is clicked.
    
2. Validate email input (cannot be empty).
    
3. Print numbers 1–10 using loop.
    
4. Create a function that returns square of a number.
    
5. Add click event using addEventListener.
    

---

# 🟢 1️⃣ Creating Nodes

## 🔹 `document.createElement()`

Creates a new HTML element.

```javascript
let div = document.createElement("div");
```

---

## 🔹 `document.createTextNode()`

Creates a text node.

```javascript
let text = document.createTextNode("Hello World");
```

---

## 🔹 `element.cloneNode()`

Copies a node.

```javascript
let newDiv = div.cloneNode(true);
```

- `true` → deep copy (copies children too)
    
- `false` → only the element
    

---

# 🟢 2️⃣ Adding / Inserting Nodes

## 🔹 `appendChild()`

Adds node at end of parent.

```javascript
parent.appendChild(child);
```

Example:

```javascript
let p = document.createElement("p");
p.textContent = "Hello";

document.body.appendChild(p);
```

---

## 🔹 `prepend()`

Adds node at beginning.

```javascript
parent.prepend(child);
```

---

## 🔹 `insertBefore()`

```javascript
parent.insertBefore(newNode, referenceNode);
```

Adds `newNode` before `referenceNode`.

---

## 🔹 `append()` (Modern)

```javascript
parent.append(node);
```

Difference from appendChild:

- Can add multiple nodes
    
- Can add text directly
    

---

## 🔹 `insertAdjacentElement()`

More precise positioning.

```javascript
element.insertAdjacentElement("beforebegin", newNode);
```

Positions:

- `"beforebegin"`
    
- `"afterbegin"`
    
- `"beforeend"`
    
- `"afterend"`
    

---

# 🟢 3️⃣ Removing Nodes

## 🔹 `removeChild()`

```javascript
parent.removeChild(child);
```

---

## 🔹 `remove()` (Modern & easier)

```javascript
element.remove();
```

---

# 🟢 4️⃣ Replacing Nodes

## 🔹 `replaceChild()`

```javascript
parent.replaceChild(newNode, oldNode);
```

---

## 🔹 `replaceWith()` (Modern)

```javascript
oldNode.replaceWith(newNode);
```

---

# 🟢 5️⃣ Navigating Between Nodes

These are VERY COMMON in exams.

## 🔹 Parent

```javascript
element.parentNode
element.parentElement
```

---

## 🔹 Children

```javascript
element.childNodes
element.children
```

Difference:

- `childNodes` → includes text nodes
    
- `children` → only element nodes
    

---

## 🔹 First & Last Child

```javascript
element.firstChild
element.lastChild
```

Better:

```javascript
element.firstElementChild
element.lastElementChild
```

---

## 🔹 Siblings

```javascript
element.nextSibling
element.previousSibling
```

Better:

```javascript
element.nextElementSibling
element.previousElementSibling
```

---

# 🟢 6️⃣ Changing Node Content

## 🔹 `innerHTML`

```javascript
element.innerHTML = "<b>Hello</b>";
```

Parses HTML.

---

## 🔹 `textContent`

```javascript
element.textContent = "Hello";
```

Treats everything as text (safer).

---

# 🟢 7️⃣ Attribute Management

## 🔹 `setAttribute()`

```javascript
element.setAttribute("class", "box");
```

---

## 🔹 `getAttribute()`

```javascript
element.getAttribute("class");
```

---

## 🔹 `removeAttribute()`

```javascript
element.removeAttribute("id");
```

---

# 🔥 IMPORTANT THEORY QUESTIONS

### ❓ Difference between appendChild() and append()?

|appendChild|append|
|---|---|
|Only one node|Multiple allowed|
|Only nodes|Can add text|
|Older|Modern|

---

### ❓ Difference between childNodes and children?

- `childNodes` → includes text (spaces, line breaks)
    
- `children` → only elements
    

---

### ❓ Difference between innerHTML and textContent?

- `innerHTML` → interprets HTML
    
- `textContent` → plain text only
    

---

# 🔥 Typical Exam Practical Question

"Create a button. When clicked, create a new paragraph and append it to a div."

```javascript
document.getElementById("btn").addEventListener("click", function() {
    let p = document.createElement("p");
    p.textContent = "New Paragraph";
    document.getElementById("container").appendChild(p);
});
```

---

# 🔥 Quick Oral Viva Questions

1. What is a DOM node?
    
2. What is difference between element node and text node?
    
3. What happens if you remove a parent node?
    
4. What does cloneNode(true) mean?
    
5. Why is textContent safer than innerHTML?
    

---


# Border in CSS
## ✅ `border` Property

The shorthand syntax:

```css
border: width style color;
```

Example (like in your code):

```css
border: 1px solid black;
```

---

## 🔹 1️⃣ Border Width Values

Controls thickness.

```css
border-width: 5px;
```

Possible values:

- `thin`
    
- `medium` (default)
    
- `thick`
    
- `1px`, `2px`, `5px`
    
- `0`
    

You can also specify per side:

```css
border-width: 1px 2px 3px 4px; 
/* top right bottom left */
```

---

## 🔹 2️⃣ Border Style Values (VERY IMPORTANT 🔥)

You **must** specify a style or border won’t appear.

Possible values:

```css
border-style: solid;
```

### All Possible Styles:

- `none` (default)
    
- `solid`
    
- `dashed`
    
- `dotted`
    
- `double`
    
- `groove`
    
- `ridge`
    
- `inset`
    
- `outset`
    
- `hidden`
    

Example:

```css
border: 3px dashed red;
```

---

## 🔹 3️⃣ Border Color Values

```css
border-color: red;
border-color: #ff0000;
border-color: rgb(255,0,0);
```

You can also specify different colors per side:

```css
border-color: red blue green yellow;
/* top right bottom left */
```

---

## 🔹 4️⃣ Border Per Side

You can control sides individually:

```css
border-top: 2px solid red;
border-bottom: 5px dashed blue;
border-left: 1px solid black;
border-right: none;
```

---

## 🔹 5️⃣ Border Radius

Rounded corners:

```css
border-radius: 10px;
```

Circle:

```css
border-radius: 50%;
```

---

## 🔥 Important Exam Points

### ❓ What happens if you write:

```css
border: 5px red;
```

It won’t show — because **style is missing**.

Correct:

```css
border: 5px solid red;
```

---

### ❓ Default values:

- border-width → `medium`
    
- border-style → `none`
    
- border-color → current text color
    

---

## 🔥 In Your Code

You used:

```css
border: 1px solid black;
```

Meaning:

- width = 1px
    
- style = solid
    
- color = black
    

That’s why your `.box` has visible borders.

---

If you want, I can now test you with tricky border MCQs professors like to give 😄


# Creating Columns in Webpage
## ✅ Requirements

- Left side: (1st col)
    
    - 10% width
        
    - Full page height
        
    - Contains text
        
- Right side: (2nd col)
    
    - 90% width
        
    - Multiple divs stacked vertically
        
    - Each has heading + paragraph
        

---

## ✅ Minimal Working Code

```html
<!DOCTYPE html>
<html>
<head>
<style>
body {
  margin: 0;
  display: flex;
  height: 100vh;
}

.left {
  width: 10%;
  background: lightgray;
  padding: 10px;
}

.right {
  width: 90%;
  padding: 10px;
}

.box {
  border: 1px solid black;
  margin-bottom: 10px;
  padding: 10px;
}
</style>
</head>

<body>

<div class="left">
  <p>Left Side Text</p>
</div>

<div class="right">
  <div class="box">
    <h2>Heading 1</h2>
    <p>Some content here.</p>
  </div>

  <div class="box">
    <h2>Heading 2</h2>
    <p>Some content here.</p>
  </div>

  <div class="box">
    <h2>Heading 3</h2>
    <p>Some content here.</p>
  </div>
</div>

</body>
</html>
```

---

## 🧠 Why This Works

### `display: flex;`

Makes children (.left and .right) appear side by side.

### `height: 100vh;`

Makes layout span full viewport height.

### `.left { width: 10%; }`

Left occupies 10%.

### `.right { width: 90%; }`

Right occupies remaining space.

### `.box`

Stacks automatically because divs are block elements.

---

## 🔥 Even More Minimal Version (Cleaner)

You can even remove width 90% and just use flex:

```css
.left { width: 10%; }
.right { flex: 1; }
```

This automatically takes remaining width.

---

## 🔥 Exam Theory Questions They May Ask

1. Why use flexbox instead of float?
    
2. What does `100vh` mean?
    
3. Why remove default body margin?
    
4. What happens if width is not specified?
    

---



# Fallback Fonts
## ✅ What is a Fallback Font?

A **fallback font** is a backup font used if the first font is not available on the user’s system.

Browsers try fonts **from left to right**.

---

## 🔹 Basic Syntax

```css
font-family: "Primary Font", "Second Font", generic-family;
```

Example:

```css
font-family: Arial, Helvetica, sans-serif;
```

### How it works:

1. Try **Arial**
    
2. If not available → try **Helvetica**
    
3. If not available → use any **sans-serif** font
    

---

## 🔹 Using Quotes

If font name has space, use quotes:

```css
font-family: "Times New Roman", Times, serif;
```

If no space, quotes not required:

```css
font-family: Arial, sans-serif;
```

---

## 🔹 Generic Font Families (Always Put at End)

Very important for exam.

- `serif`
    
- `sans-serif`
    
- `monospace`
    
- `cursive`
    
- `fantasy`
    

Example:

```css
font-family: "Roboto", Arial, sans-serif;
```

If Roboto not loaded → Arial  
If Arial not available → any sans-serif

---

## 🔥 Best Practice Example

```css
body {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}
```

This gives multiple fallbacks.

---

## 🔥 If Using Custom Font (@font-face)

Even then you should add fallback:

```css
font-family: "MyCustomFont", Arial, sans-serif;
```

If custom font fails → browser still shows readable text.

---

## 🔥 Exam Short Answer

> A fallback font is a backup font specified in the font-family property.  
> The browser tries fonts from left to right and uses the first available one.

---

## 🔥 Trick Question Professors Ask

❓ What happens if none of the fonts are available?

If no generic family is provided → browser chooses default font.

That’s why always end with:

- serif
    
- sans-serif
    
- monospace
    

---


# Example

Below is **minimal `simple.js` code** that satisfies following requirements:

- Add text to list (inside `game` div)
    
- Mouse Hover → changes background to cyan + font size to font size +5px
    
- Mouse leave → restore original size & background
    
- Click → delete item
    
- No libraries
    
- Works for ANY starting font size (reads computed style)
    

---

## ✅ simple.js

```javascript
// Wait until DOM loads
document.addEventListener("DOMContentLoaded", function () {

  const input = document.querySelector("input");
  const button = document.querySelector("button");
  const gameDiv = document.getElementById("game");

  button.addEventListener("click", function () {

    const text = input.value.trim();
    if (text === "") return;

    const item = document.createElement("div");
    item.textContent = text;

    // Mouse enter
    item.addEventListener("mouseenter", function () {
      const currentSize = window.getComputedStyle(item).fontSize;
      item.dataset.originalSize = currentSize;
      item.style.backgroundColor = "cyan";
      item.style.fontSize = (parseFloat(currentSize) + 5) + "px";
    });

    // Mouse leave
    item.addEventListener("mouseleave", function () {
      item.style.backgroundColor = "white";
      item.style.fontSize = item.dataset.originalSize;
    });

    // Click to delete
    item.addEventListener("click", function () {
      item.remove();
    });

    gameDiv.appendChild(item);
    input.value = "";
  });

});
```

---

## ✅ Why This Satisfies Requirements

### ✔ Works for any starting font size

```javascript
window.getComputedStyle(item).fontSize
```

Reads the real CSS value dynamically.

---

### ✔ Restores original size

Stored in:

```javascript
item.dataset.originalSize
```

---

### ✔ Deletes item on click

```javascript
item.remove();
```

---

### ✔ No libraries used

Pure vanilla JavaScript.

---

## 🔥 Very Important Concepts Used (Exam Points)

- `createElement()`
    
- `appendChild()`
    
- `addEventListener()`
    
- `getComputedStyle()`
    
- `dataset`
    
- `remove()`
    

---



# Modern JavaScript revision sheet (ES6 concepts).  


# 🔵 1️⃣ `var` Scope

### ✅ Code

```javascript
function sayHello(){
	for (var i = 0; i<5; i++){
		console.log(i);
	}
	console.log(i);
}
sayHello();
```

### ✅ Output

```
0
1
2
3
4
5
```

### ✅ Reason

`var` is **function scoped**, not block scoped.  
After the loop ends, `i` becomes 5, and it is still accessible inside the function.

---

# 🔵 2️⃣ `const` Reassignment

### ✅ Code

```javascript
const x = 5;
x = 1;
```

### ✅ Output

```
TypeError: Assignment to constant variable.
```

### ✅ Reason

`const` variables cannot be reassigned after initialization.

---

# 🔵 3️⃣ Object with const

### ✅ Code

```javascript
const person = {
name: "Saif",
walk: function(){},
talk() {}
};

person.talk();
person.name = "";

const targetMember = "name";
person[targetMember] = "Ali";
```

### ✅ Output

No console output (unless `talk()` logs something).

Final object:

```javascript
{ name: "Ali", walk: ƒ, talk: ƒ }
```

### ✅ Reason

`const` prevents reassignment of the variable,  
but **object properties can still be modified**.

---

# 🔵 4️⃣ `this` Inside Method

### ✅ Code

```javascript
const person = {
	name: "Saif",
	walk() {
		console.log(this);
	}
};

person.walk();
```

### ✅ Output

```
{ name: "Saif", walk: ƒ }
```

### ✅ Reason

When a method is called using `object.method()`,  
`this` refers to the object.

---

# 🔵 5️⃣ Standalone Function

### ✅ Code

```javascript
const walkOne = person.walk;
walkOne();
```

### ✅ Output (browser)

```
Window {...}
```

(or `undefined` in strict mode)

### ✅ Reason

Function is no longer called as a method of object.  
So `this` becomes global object (or undefined in strict mode).

---

# 🔵 6️⃣ `bind()`

### ✅ Code

```javascript
const walk = person.walk.bind(person);
walk();
```

### ✅ Output

```
{ name: "Saif", walk: ƒ }
```

### ✅ Reason

`bind(person)` permanently attaches `this` to `person`.

---

# 🔵 7️⃣ Arrow Functions (Square)

### ✅ Code

```javascript
const squareOne = function(number){
	return number * number;
}

const squareTwo = number => number * number;

console.log(squareOne(5));
console.log(squareTwo(5));
```

### ✅ Output

```
25
25
```

### ✅ Reason

Both functions return square of number.  
Arrow function is shorter syntax.

---

# 🔵 8️⃣ `filter()`

### ✅ Code

```javascript
const jobs = [
	{id:1, isActive:true},
	{id:2, isActive:true},
	{id:3, isActive:false}
];

const activeJobsOne = jobs.filter(function(job) {
	return job.isActive;
});

const activeJobsTwo = jobs.filter(job => job.isActive);

console.log(activeJobsOne);
console.log(activeJobsTwo);
```

### ✅ Output

```
[
 {id:1, isActive:true},
 {id:2, isActive:true}
]
[
 {id:1, isActive:true},
 {id:2, isActive:true}
]
```

### ✅ Reason

`filter()` keeps only elements where condition is true.

---

# 🔵 9️⃣ Arrow Functions & `this`

### ✅ Code

```javascript
const person = {
	talk () {
		console.log("This: ", this);

		var self = this;

		setTimeout(function() {
			console.log("This: ", this);
			console.log("Self: ", self);
		}, 1000)

		setTimeout(()=> {
			console.log("this", this)
		}, 1000);
	}
};

person.talk();
```

### ✅ Output

Immediately:

```
This:  { talk: ƒ }
```

After 1 second:

```
This:  Window
Self:  { talk: ƒ }
this { talk: ƒ }
```

### ✅ Reason

- First log → normal method → `this` = object.
    
- Regular function inside setTimeout → `this` becomes global.
    
- Arrow function does NOT rebind `this` → inherits from outer scope.
    

Very important ES6 concept.

---

# 🔵 🔟 `map()`

### ✅ Code

```javascript
const colors = ["red", "green", "blue"];
const items = colors.map(color => `<li>${color}</li>`);
console.log(items);
```

### ✅ Output

```
["<li>red</li>", "<li>green</li>", "<li>blue</li>"]
```

### ✅ Reason

`map()` transforms each element and returns a new array.

---

# 🔵 1️⃣1️⃣ Object Destructuring

### ✅ Code

```javascript
const address = {
	street: '5th',
	city: 'Lahore',
	country: 'Pakistan'
};

const {street, city, country} = address;
const { street: st } = address;
```

### ✅ Output

No console output.

Values:

```
street = "5th"
city = "Lahore"
country = "Pakistan"
st = "5th"
```

### ✅ Reason

Destructuring extracts properties into variables.  
`street: st` renames variable.

---

# 🔵 1️⃣2️⃣ Spread Operator (Array)

### ✅ Code

```javascript
const first = [1,2,3];
const second = [4,5,6];

var combined = [...first, 'a', ...second, 'saif'];
console.log(combined);

var clone = [...first];
console.log(clone);
```

### ✅ Output

```
[1,2,3,'a',4,5,6,'saif']
[1,2,3]
```

### ✅ Reason

`...` spreads array elements.

---

# 🔵 1️⃣3️⃣ Spread (Objects)

### ✅ Code

```javascript
const One = {Name: "Saif"};
const Two = {Job: "Lecturer"};

const Merge = {...One, ...Two, Location: "NUCES-FAST, Lahore Campus"};
console.log(Merge);
```

### ✅ Output

```
{
 Name: "Saif",
 Job: "Lecturer",
 Location: "NUCES-FAST, Lahore Campus"
}
```

### ✅ Reason

Spread merges objects into new object.

---

# 🔵 1️⃣4️⃣ Classes

### ✅ Code

```javascript
class Human {
	constructor(name){
		this.name = name;
	}
	walk(){
		console.log("Human walk");
	}
}

const human = new Human();
human.walk();
```

### ✅ Output

```
Human walk
```

### ✅ Reason

`walk()` method prints string.

---

# 🔵 1️⃣5️⃣ Inheritance

### ✅ Code

```javascript
class Teacher extends Human {
	constructor(name, degree){
		super(name)
		this.degree = degree;
	}
	teach(){
		console.log("teach");
	}
}

const teacher = new Teacher('Saif', 'MSc');
```

### ✅ Output

No console output.

Object created:

```
Teacher { name: "Saif", degree: "MSc" }
```

### ✅ Reason

`extends` creates inheritance.  
`super(name)` calls parent constructor.

---

# 🔵 1️⃣6️⃣ Modules

### ✅ Code

```javascript
import {Teacher} from './teacher'
const teacherOne = new Teacher('Saif', 'MSc');
```

### ✅ Output

Works only if `Teacher` is exported.

### ✅ Reason

- Named export → `export class Teacher`
    
- Default export → `export default Teacher`
    

---

# ⚠️ Important

If all snippets run in same file → ❌ Redeclaration errors  
because `person` and `Human` are declared multiple times.

---

# Example 
Your task is to create a web page using html, CSS and JavaScript for dynamic quiz application. The application should have the following features: 1. Timer: Implement a timer that counts down from a specified time (e.g. 5 minutes). You can use 'math.floor()' (to round off the number) and 'setTimeout()'. 2. Question: Displays the question one at a time. (Assume we have only 5 questions). 3. Answer: One input field or text area, to take the answer from the user. 4. Previous/Next Button: One previous and one next button, to navigate between the questions. Ensure to disable/hide the 'previous' button, when the user is on the first question and, disable/hide 'next' button when the user is on the last question. 5. Submit: One submit button that, upon clicking prevents the user from changing their answers, and displays a dialogue box indicating the number of question out of 5, attempted by the user

# ✅ Complete Minimal Code


```html
<!DOCTYPE html>
<html>
<head>
    <title>Dynamic Quiz</title>
    <style>
        body { font-family: Arial; text-align: center; }
        #quiz-box { width: 400px; margin: auto; }
        button { margin: 5px; }
        #timer { font-weight: bold; color: red; }
    </style>
</head>
<body>

<h2>Quiz Application</h2>
<div id="timer">Time Left: 05:00</div>

<div id="quiz-box">
    <h3 id="question"></h3>
    <textarea id="answer" rows="3" cols="40"></textarea><br>

    <button id="prev" onclick="prevQuestion()">Previous</button>
    <button id="next" onclick="nextQuestion()">Next</button>
    <button onclick="submitQuiz()">Submit</button>
</div>

<script>
    const questions = [
        "What is HTML?",
        "What is CSS?",
        "What is JavaScript?",
        "What is DOM?",
        "What is an event?"
    ];

    let current = 0;
    let answers = new Array(5).fill("");
    let time = 300; // 5 minutes = 300 seconds
    let submitted = false;

    function showQuestion() {
        document.getElementById("question").innerText = questions[current];
        document.getElementById("answer").value = answers[current];

        document.getElementById("prev").style.display = current === 0 ? "none" : "inline";
        document.getElementById("next").style.display = current === questions.length - 1 ? "none" : "inline";
    }

    function nextQuestion() {
        saveAnswer();
        current++;
        showQuestion();
    }

    function prevQuestion() {
        saveAnswer();
        current--;
        showQuestion();
    }

    function saveAnswer() {
        answers[current] = document.getElementById("answer").value;
    }

    function submitQuiz() {
        if (submitted) return;
        saveAnswer();
        submitted = true;

        document.getElementById("answer").disabled = true;
        document.getElementById("prev").disabled = true;
        document.getElementById("next").disabled = true;

        let attempted = answers.filter(a => a.trim() !== "").length;
        alert("You attempted " + attempted + " out of 5 questions.");
    }

    function startTimer() {
        if (time <= 0) {
            alert("Time's up!");
            submitQuiz();
            return;
        }

        let minutes = Math.floor(time / 60);
        let seconds = time % 60;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        document.getElementById("timer").innerText =
            "Time Left: " + minutes + ":" + seconds;

        time--;
        setTimeout(startTimer, 1000);
    }

    showQuestion();
    startTimer();
</script>

</body>
</html>
```

---

# ✅ How This Meets Requirements

### 1️⃣ Timer

- Uses `setTimeout()`
    
- Uses `Math.floor()` for minutes
    
- Auto submits when time reaches 0
    

### 2️⃣ One Question at a Time

- `current` index controls question display
    
- `showQuestion()` updates UI
    

### 3️⃣ Answer Input

- Single `<textarea>`
    
- Answers stored in `answers[]`
    

### 4️⃣ Previous / Next Buttons

- Hidden when:
    
    - On first question → Previous hidden
        
    - On last question → Next hidden
        

### 5️⃣ Submit Button

- Prevents editing
    
- Disables navigation
    
- Shows alert with attempted count
    

---

# 🧠 Exam Tip

Common viva questions from this:

- Why use `setTimeout()` instead of `setInterval()`?
    
- Why store answers in an array?
    
- Why use `trim()` before counting attempts?
    
- What is the difference between `disabled` and `display: none`?
    

---

# Javascript List Methods

# 1️⃣ Adding / Removing Elements

### `push()` → Add at the **end**

```javascript
let arr = [1, 2, 3];
arr.push(4);
console.log(arr); // [1, 2, 3, 4]
```

### `pop()` → Remove from **end**

```javascript
arr.pop();
console.log(arr); // [1, 2, 3]
```

### `unshift()` → Add at the **start**

```javascript
arr.unshift(0);
console.log(arr); // [0, 1, 2, 3]
```

### `shift()` → Remove from **start**

```javascript
arr.shift();
console.log(arr); // [1, 2, 3]
```

---

# 2️⃣ Searching / Finding

### `indexOf()` → first index of element

```javascript
let arr = ["a","b","c"];
console.log(arr.indexOf("b")); // 1
```

### `includes()` → check if element exists

```javascript
console.log(arr.includes("c")); // true
```

---

# 3️⃣ Transforming / Filtering

### `filter()` → return elements that pass a test

```javascript
let nums = [1, 2, 3, 4, 5];
let evens = nums.filter(n => n % 2 === 0);
console.log(evens); // [2, 4]
```

### `map()` → transform elements

```javascript
let squares = nums.map(n => n * n);
console.log(squares); // [1,4,9,16,25]
```

### `forEach()` → loop through array

```javascript
nums.forEach(n => console.log(n * 2)); // 2 4 6 8 10
```

---

# 4️⃣ Sorting / Reversing

### `sort()` → sort elements

```javascript
let arr = [3,1,2];
arr.sort();
console.log(arr); // [1,2,3]
```

> For numbers, use custom comparator:

```javascript
arr.sort((a,b)=>a-b); // ascending
```

### `reverse()` → reverse order

```javascript
arr.reverse();
console.log(arr); // [3,2,1]
```

---

# 5️⃣ Joining / Slicing

### `join()` → convert to string

```javascript
console.log(arr.join("-")); // "3-2-1"
```

### `slice()` → get subarray

```javascript
let sub = arr.slice(0,2);
console.log(sub); // [3,2]
```

### `splice()` → remove/replace elements

```javascript
arr.splice(1,1,"new"); // start at 1, remove 1, add "new"
console.log(arr); // [3, "new", 1]
```

---

# 6️⃣ Other Useful Methods

- `concat()` → merge arrays
    

```javascript
[1,2].concat([3,4]); // [1,2,3,4]
```

- `find()` → first element matching a condition
    

```javascript
let objArr = [{id:1},{id:2}];
console.log(objArr.find(o => o.id===2)); // {id:2}
```

- `findIndex()` → index of first match
    

```javascript
console.log(objArr.findIndex(o => o.id===2)); // 1
```

- `some()` → at least one passes test
    

```javascript
console.log(nums.some(n=>n>4)); // true
```

- `every()` → all elements pass test
    

```javascript
console.log(nums.every(n=>n>0)); // true
```

- `fill()` → fill array with value
    

```javascript
let arr2 = new Array(3).fill(0); 
console.log(arr2); // [0,0,0]
```

---

# 🔹 Summary Table

|Method|Purpose|Example|
|---|---|---|
|push|add to end|arr.push(5)|
|pop|remove from end|arr.pop()|
|unshift|add to start|arr.unshift(0)|
|shift|remove from start|arr.shift()|
|map|transform elements|arr.map(x=>x*2)|
|filter|filter elements|arr.filter(x=>x>2)|
|forEach|loop|arr.forEach(x=>console.log(x))|
|find|find first element|arr.find(x=>x>2)|
|findIndex|index of first match|arr.findIndex(x=>x>2)|
|some|check if any pass|arr.some(x>2)|
|every|check if all pass|arr.every(x>0)|
|sort|sort array|arr.sort((a,b)=>a-b)|
|reverse|reverse array|arr.reverse()|
|join|convert to string|arr.join("-")|
|slice|subarray|arr.slice(1,3)|
|splice|remove/replace elements|arr.splice(1,1,"new")|
|concat|merge arrays|[1].concat([2])|
|fill|fill array|new Array(3).fill(0)|

---

Absolutely! Let’s break down **Promises** and **async/await** in JavaScript clearly, with **concepts, examples, and expected behavior**.

---
# Promises and Async Await in JS
# 🔵 1️⃣ Promises

A **Promise** is an object that represents a value which **may be available now, later, or never**.  
It’s mainly used for **asynchronous operations** like fetching data, reading files, etc.

A promise has **three states**:

|State|Meaning|
|---|---|
|Pending|Not yet resolved or rejected|
|Fulfilled|Operation successful → `.then()` runs|
|Rejected|Operation failed → `.catch()` runs|

---

### ✅ Creating a Promise

```javascript
const myPromise = new Promise((resolve, reject) => {
    let success = true; // try false to test reject
    if (success) {
        resolve("Task completed!");
    } else {
        reject("Task failed!");
    }
});

myPromise
    .then(result => console.log("Success:", result))
    .catch(error => console.log("Error:", error));
```

**Output** (if `success = true`):

```
Success: Task completed!
```

**Output** (if `success = false`):

```
Error: Task failed!
```

**Reason:**

- `resolve()` → triggers `.then()`
    
- `reject()` → triggers `.catch()`
    

---

### ✅ Chaining Promises

```javascript
new Promise((resolve) => {
    resolve(5);
})
.then(result => {
    console.log(result); // 5
    return result * 2;
})
.then(result => {
    console.log(result); // 10
});
```

**Reason:**  
Each `.then()` receives the value returned from the previous `.then()`.

---

# 🔵 2️⃣ Async / Await

`async/await` is **syntactic sugar for Promises**.  
It makes asynchronous code look **synchronous**.

- `async` → marks a function as asynchronous; it always returns a Promise
    
- `await` → pauses execution until the Promise resolves
    

---

### ✅ Example

```javascript
function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function myTask() {
    console.log("Task started");
    await wait(2000); // wait for 2 seconds
    console.log("Task completed after 2 seconds");
}

myTask();
```

**Output:**

```
Task started
Task completed after 2 seconds
```

**Reason:**

- `await` pauses `myTask` until `wait()` Promise resolves
    
- But the rest of the program can continue executing (non-blocking)
    

---

### ✅ Async Function Returning Value

```javascript
async function add(a, b) {
    return a + b;
}

add(5, 3).then(result => console.log(result)); // 8
```

**Reason:**

- `async` function always returns a Promise
    
- `return` inside async → resolves the Promise
    

---

### ✅ Handling Errors in Async / Await

```javascript
async function testError() {
    try {
        let result = await Promise.reject("Something went wrong");
        console.log(result);
    } catch (err) {
        console.log("Caught:", err);
    }
}

testError();
```

**Output:**

```
Caught: Something went wrong
```

**Reason:**

- Use `try/catch` to handle Promise rejections in async/await
    

---

# 🔹 Summary

|Feature|Promises|Async/Await|
|---|---|---|
|Syntax|`.then().catch()`|`await` inside `async`|
|Readability|Can be nested (callback-like)|Looks synchronous|
|Error Handling|`.catch()`|`try/catch`|
|Chaining|`.then()` chain|Sequential `await` statements|

---

# 🔥 Quick Example Combining Both

```javascript
async function getData() {
    try {
        let data = await fetch('https://jsonplaceholder.typicode.com/todos/1')
                        .then(res => res.json());
        console.log(data);
    } catch(err) {
        console.log("Error:", err);
    }
}

getData();
```

**Reason:**

- `fetch()` returns a Promise
    
- `await` pauses until the data is fetched
    
- `try/catch` handles network errors
    

---
# Event Loop in JS

# 🔵 1️⃣ What is the Event Loop?

The **Event Loop** is a mechanism that allows JavaScript (which is single-threaded) to perform **non-blocking asynchronous operations**.

Even though JS has **one main thread**, it can handle things like:

- `setTimeout` / `setInterval`
    
- Promises (`.then`)
    
- DOM events (click, keypress)
    
- Fetch/XHR requests
    

…without blocking the main execution.

---

# 🔹 Key Components

1. **Call Stack**
    
    - Where function executions happen.
        
    - JavaScript runs code **line by line** here.
        
2. **Web APIs / Browser APIs**
    
    - Provided by browser, e.g., `setTimeout`, DOM events, `fetch`.
        
    - JS itself cannot handle timers; browser does.
        
3. **Callback Queue (Task Queue)**
    
    - Holds **callbacks** from async operations ready to run.
        
4. **Event Loop**
    
    - Keeps checking: **Is the call stack empty?**
        
        - If yes → push next callback from the queue to the stack.
            
        - If no → wait.
            

---

# 🔵 2️⃣ Example

```javascript
console.log("Start");

setTimeout(() => {
    console.log("Timeout 1");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise 1");
});

console.log("End");
```

### ✅ Output:

```text
Start
End
Promise 1
Timeout 1
```

### ✅ Reason:

1. `"Start"` → goes on call stack → prints
    
2. `setTimeout` → browser API handles timer → callback goes to **task queue** after 0ms
    
3. `Promise.resolve().then()` → microtask queue → callbacks run **before task queue**
    
4. `"End"` → prints
    
5. Event loop checks queues → **microtasks first** → `"Promise 1"` prints
    
6. Then **task queue** → `"Timeout 1"` prints
    

---

# 🔹 Important Notes

- **Microtasks** (Promise callbacks, `MutationObserver`) run **before tasks** (`setTimeout`, `setInterval`) after each stack execution.
    
- JS is **single-threaded**, but async operations allow it to **appear concurrent**.
    
- Event loop explains why `setTimeout(fn, 0)` doesn’t run immediately.
    

---

# 🔵 3️⃣ Visual Analogy

```
Call Stack: [Start] → [console.log("Start")]
Web API: timer
Task Queue: setTimeout callback
Microtask Queue: Promise callback
Event Loop: Checks if stack is empty → runs callbacks
```

---

# 🔵 4️⃣ Another Example (Tricky)

```javascript
console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => console.log("C"));

console.log("D");
```

**Output:**

```
A
D
C
B
```

**Reason:**

- `"A"` → stack
    
- `"D"` → stack
    
- Promise → microtask → executes after stack empty
    
- `setTimeout` → task queue → executes after microtasks
    

---

# ✅ TL;DR

- JS runs **single-threaded** on the call stack
    
- Asynchronous code uses **Web APIs** → callbacks go to **queues**
    
- **Event loop** picks callbacks **from microtask queue first**, then task queue
    
- Explains async behavior like `setTimeout`, Promises, and fetch
    

---

### Why does promise 1 gets printed before timeout 1?
---

### The code in question:

```javascript
console.log("Start");

setTimeout(() => {
    console.log("Timeout 1");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise 1");
});

console.log("End");
```

---

### ✅ Output:

```
Start
End
Promise 1
Timeout 1
```

---

### 🔹 Step-by-step Reasoning

1. **`console.log("Start")`**
    
    - Goes on the **call stack**, executes immediately → prints `Start`.
        
2. **`setTimeout(..., 0)`**
    
    - JS sends the callback to the **browser API / timer**.
        
    - After 0ms, the callback is **ready to run**, but it goes to the **task queue**, not directly to the call stack.
        
    - **It will only run after the stack is empty AND all microtasks are done.**
        
3. **`Promise.resolve().then(...)`**
    
    - Promise callbacks go to the **microtask queue** (sometimes called job queue).
        
    - Microtasks are **always executed before tasks** (like `setTimeout`) once the call stack is empty.
        
4. **`console.log("End")`**
    
    - Executed immediately → prints `End`.
        
5. **Event loop checks**
    
    - Call stack is empty → first it looks at **microtask queue** → finds Promise callback → prints `Promise 1`.
        
    - Then it looks at **task queue** → finds `setTimeout` callback → prints `Timeout 1`.
        

---

### 🔹 Key Rule:

> **Microtasks (Promise callbacks) always run before tasks (`setTimeout`) once the call stack is empty.**

So even if the `setTimeout` is `0ms`, it **never executes before microtasks**.

---

### 🔹 Visual Analogy

|Queue / Stack|Content|Notes|
|---|---|---|
|Call Stack|`console.log("Start")`|executes immediately|
|Task Queue|`setTimeout callback`|waits behind microtasks|
|Microtask Queue|`Promise callback`|executes first after stack is empty|
|Call Stack|`console.log("End")`|executes immediately|

**Execution Order:** Start → End → Promise 1 → Timeout 1

---

### 🔹 Extra Tip for Exams

- `setTimeout(fn, 0)` does **not** mean “run immediately”.
    
- Promises (`.then`) are **higher priority** due to microtask queue.
    
- Remember: **Call Stack → Microtask Queue → Task Queue**
    

---
