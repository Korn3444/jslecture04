//สร้างโมลดูลแบบ ESModule
let data1 = 'Hi'

const data2 = 'Hello'


function showHey(){
       console.log('Hey')
}

const sum = (n1,n2) => {
    return n1 + n2
}

exports default = {
    data1,
    data2,
    showHey,
    sum
}   