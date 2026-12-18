class productnew{
    
    #ratings; // private data member, not accessible outside the class
    constructor(n,p,r){
        this.name=n;
        this.price=p;
        this.#ratings=r;
    }
 

    display(){
        console.log("displaying current product ratings: ", this.#ratings);
    }
    //static method
    static displaystatic(obj){
        console.log("private data member that is ratings is unaccessible outside the class");
    }

get getratings() {
    console.log(this.#ratings)
}
set setratings(r){
    if (r<0) return;
    this.#ratings=r;
}


}
const notebook= new productnew("notebook", 50, 4.8);
console.log(notebook); 
notebook.display()//obj name in instance fn
productnew.displaystatic(notebook)//class name in static fn
