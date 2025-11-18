const isUpperCase = require('../utils/esmayuscula');

describe('palabras', () => {
    test.each`
      sentence | expectedResult    
      ${"roma"}       | ${false}
      ${"ROMA"}       |${true}
      ${"Roma"}       |${false}
      ${"Hola Roma"}       |${false}

    `('$sentence should return $expectedResult', ({sentence, expectedResult}) => {
      expect(isUpperCase(sentence)).toBe(expectedResult);
    });
  })