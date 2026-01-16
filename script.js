class Students {
    constructor(parametr) {
        this.name = parametr.name;
        this.surname = parametr.surname;
        this.group = parametr.group;
    }
    
    information() {
        console.log(this.name);
    }
}

let student1 = new Students({name:'Artem',surname: 'Petrov', group:'25'});
let student2 = new Students({name:'Kiril',surname: 'Ivanov', group:'22'});

student1.information();  
student2.information();  

class Component {
    constructor(selector){
        this.$el=document.querySelector(selector)
    }
}

class Box extends Component {
    constructor(options){
        super(options.selector)
        this.$el.style.width = options.width+'px'
        this.$el.style.height = options.height+'px'
        this.$el.style.background = options.color
    }
    blockHide(){
        this.$el.style.display = 'none'
    }
    editColor(color){
        this.$el.style.background=color
    }
    editHeight(height){
        this.$el.style.height = height
    }
}
const box1 = new Box(
    {
        selector: 'box1',
        width:1000,
        height:50,
        color:'blue'
    }

)
box1.blockHide()
box1.height(120)