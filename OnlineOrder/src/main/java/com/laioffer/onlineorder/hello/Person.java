package com.laioffer.onlineorder.hello;

public record Person(
        String name,              // Name
        String company,           // Company
        Address homeAddress,      // Home address (nested Record)
        Book favoriteBook         // Favorite book (nested Record)
) {
}
