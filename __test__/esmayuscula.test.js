const isUpperCase = require('../utils/esmayuscula');
test ("devuelve verdadero si la palabra es mayuscula", () => {

    expect(isUpperCase("CABALLO")).toBe(true);

})

test ("da falso si la palabra es minuscula", () => {

    expect(isUpperCase("caballo")).toBe(false);
    
})
