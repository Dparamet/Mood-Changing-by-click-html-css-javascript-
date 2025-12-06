const stone = document.getElementById("stone");


function changeMood()
{
    let randomNum = Math.floor(Math.random()* 10);
    if(randomNum == 1)
    {
        stone.style.backgroundColor="red";
    }else if(randomNum == 2)
    {
        stone.style.backgroundColor="orange";
    }else if(randomNum == 3)
    {
        stone.style.backgroundColor="yellow";
    }else if(randomNum == 4)
    {
        stone.style.backgroundColor="green";
    }else if(randomNum == 5)
    {
        stone.style.backgroundColor="blue";
    }else if(randomNum == 6)
    {
        stone.style.backgroundColor="#4169e1";
    }else if(randomNum == 7)
    {
        stone.style.backgroundColor="#00008b";
    }else if(randomNum == 8)
    {
        stone.style.backgroundColor="purple";
    }else if(randomNum == 9)
    {
        stone.style.backgroundColor="black";
    }else
    {
        stone.style.backgroundColor="white";
    }
}


   
    stone.addEventListener("click", changeMood);
