let display = document.getElementById("display");



function press(value)
{

display.value += value;

}



function clearDisplay()
{

display.value = "";

}



function deleteLast()
{

display.value = display.value.slice(0,-1);

}



function calculate()
{

try
{

display.value = eval(display.value);

}

catch
{

display.value = "Error";

}

}



// Keyboard Support

document.addEventListener("keydown", function(event)
{

let key = event.key;

if("0123456789+-*/.".includes(key))
{

press(key);

}

else if(key === "Enter")
{

calculate();

}

else if(key === "Backspace")
{

deleteLast();

}

else if(key === "Escape")
{

clearDisplay();

}

});