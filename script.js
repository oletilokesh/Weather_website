inputEle = document.getElementById("location-input")
btnEle = document.getElementById("btn")
tempEle = document.getElementById("temp-value")
descEle = document.getElementById("weth-desc")
locEle = document.getElementById("location")

btnEle.onclick = function(){
    if(inputEle.value.length != 0){
        loc = inputEle.value
        const apikey = '0bc2be12c0d722ab6fae3a4efeffd81c';
        // apikey = '2def3121046a4604a3caaf34eb32047d'
        url = `https://api.openweathermap.org/data/2.5/weather?q=${loc}&appid=${apikey}`
        console.log(url)
        fetch(url).then(res => res.json())
        .then(data =>{
            console.log(data)
            const{temp} = data.main
            const {name} = data
            const{main} = data.weather[0]
            tempEle.innerText = Math.floor(temp-273)
            locEle.innerText = name
            descEle.innerText = main
        })
        .catch(()=>{
            alert("Error")
        })
    }
    else{
        alert("Enter Valid City")
    }
    inputEle.value = ""
}