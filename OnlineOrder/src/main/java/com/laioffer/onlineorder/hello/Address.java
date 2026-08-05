package com.laioffer.onlineorder.hello;

public record Address(
        String street,   // Street
        String city,     // City
        String state,    // State/Province
        String country   // Country (null in screenshot)
) {
}
