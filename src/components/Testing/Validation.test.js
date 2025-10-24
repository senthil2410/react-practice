import { validation } from "../../utils/validation";

describe("Validation checking",()=>
{

    test('Error When Name is Empty', () => {
      expect(validation("name","")).toBe("Name is Required")
    })

    test('Error When name is less than 5 letters', () => 
    {
      expect(validation("name","Arya")).toBe("Name must be atleast 5 characters")
    })
    
    test('Returns an Empty String the valid name', () => {
      expect(validation("name","Senthil")).toBe("")
    })
   
    test('Error When Email is Empty', () => {
      expect(validation("email","")).toBe("Email is required")
    })

    test('Error When Invalid Email ', () => {
      expect(validation("email","senthilgmail.com")).toBe("Invalid email address")
    })
    
    test('Returns an Empty String the valid email', () => {
      expect(validation("email","senthil@gmail.com")).toBe("")
    })

     test('Error When Password is Empty', () => {
      expect(validation("password","")).toBe("Password is required")
    })

    test('Error When Invalid Password ', () => {
      expect(validation("password","Senthil@Kumar")).toBe("Invalid password")
    })
    
    
    test('Returns an Empty String the valid email', () => {
      expect(validation("password","Senthil@123")).toBe("")
    })

     test('Error When Phone-Number is Empty', () => {
      expect(validation("phone","")).toBe("Phone-number required")
    })

    test('Error When Invalid Phone ', () => {
      expect(validation("phone","978823440")).toBe("Phone number should be atleast 10 characters")
    })
    
    test('Returns an Empty String the valid phone', () => {
      expect(validation("phone","9788234740")).toBe("")
    })

    test('Returns an empty value for default value', () => {
    expect(validation("default", "defaultValue")).toBe("");
   });

})