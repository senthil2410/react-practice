import { sum } from "../../utils/sample";

test('Add a+b equals to c', () => {
  
  expect(sum(1, 2)).toBe(3);

})

test("Number Comparision",()=>
{
  const value=7.4;
  // expect(value).toBeGreaterThan(10)
  // expect(value).toBeLessThan(10)
  // expect(value).toBeGreaterThanOrEqual(7.5)

  expect(value).toBeCloseTo(7.4)
});


test("Checking the email validation",()=>
{
  expect("senthil@gmail.com").not.toMatch(/%s/);
  expect("senthil@gmail.com").toMatch(/gmail.com/);
});



