package com.laioffer.onlineorder.hello;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

// imports should be added automatically with Auto Import turned on
// Make sure you have auto import turned on.
@RestController
public class HelloController {
    @GetMapping("/hello")
    public String sayHello() {
        return "Hello World!";
//        Faker faker = new Faker();                    // (1) Create a Faker instance
//        String name = faker.name().fullName();         // (2) Random full name
//        String company = faker.company().name();       // (3) Random company name
//        String street = faker.address().streetAddress(); // (4) Random street address
//        String city = faker.address().city();          // (5) Random city
//        String state = faker.address().state();        // (6) Random state
//        String bookTitle = faker.book().title();       // (7) Random book title
//        String bookAuthor = faker.book().author();     // (8) Random book author
//
//        // (9) Define text template
//        String template = "This is %s\n" +           // %s = placeholder, replaced by name
//                "I work at %s\n" +           // second %s = company
//                "I live at %s in %s %s\n" + // street, city, state
//                "My favorite book is %s by %s\n"; // bookTitle, bookAuthor
//
//        // (10) Format and return
//        return template.formatted(
//                name, company, street, city, state, bookTitle, bookAuthor
//        );
    }

    @GetMapping("/bye")
    public String sayBye() {
        return "Bye Bye!";
    }

    @GetMapping("/person")
    public Person getPerson(@RequestParam(required = false, defaultValue = "Guest") String name) {
        return new Person(
                name,
                "laioffer",
                new Address("123 Happy Street", "San Francisco", "California", null),
                new Book("Clean Code", "John Smith")
        );
    }
}
