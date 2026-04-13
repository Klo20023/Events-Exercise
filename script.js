document.addEventListener("DOMContentLoaded", function (){
    const form = document.querySelector('#color-form');
    const colorInput = document.querySelector('#color-input');
    const newBox = document.querySelector('#new-box-button');
    const boxArea = document.querySelector('#box-container');

    let boxColor = null
    let boxNum = 0

    form.addEventListener('submit',function(e){
        e.preventDefault();
        const color = colorInput.value
        const boxes = document.querySelectorAll('.box')
        for(const box of boxes){
            box.style.backgroundColor = color
        }
        colorInput.value = ''
        boxColor = color

    });

    boxArea.addEventListener('dblclick', function(e){
        e.target.remove();
        boxNum--
    })

    function createBox(){
        const boxes = document.createElement('div');
        boxes.classList.add('box');    
        boxes.innerText = `Box ${boxNum}`;
        boxes.style.backgroundColor = boxColor
        boxArea.prepend(boxes);
    

        boxNum++;
    };
    
    document.addEventListener("mouseover", function (e)
	{
		if (e.target.classList.contains("box")){
			e.target.textContent = `x: ${e.pageX}, y: ${e.pageY}`;
		}
	});

	document.addEventListener("mouseout", function (e){
		if (e.target.classList.contains("box")){
			e.target.textContent = `Box ${boxNum}`;
		}
	});

    window.addEventListener('keydown', function(e){

        if (e.target.id === "color-input"){
			return;
		}

        if (e.key === "n" || e.key === "N"){
			createBox()
            const box = document.createElement('div');
            for(const box of boxes){
            box.style.backgroundColor = curColor
        }
        }
    })

    newBox.addEventListener('click',function(e){
        createBox()
        const boxes = document.querySelectorAll('.box')
        for(const box of boxes){
            box.style.backgroundColor = curColor
        }
    })
})
