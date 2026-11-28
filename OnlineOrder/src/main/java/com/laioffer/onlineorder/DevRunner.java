package com.laioffer.onlineorder;

import com.laioffer.onlineorder.service.CustomerService;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

@Component
public class DevRunner implements ApplicationRunner {

    private final CustomerService customerService;

    public DevRunner(CustomerService customerService) {
        this.customerService = customerService;
    }

    @Override
    public void run(ApplicationArguments args) {
        // Create one development account after database initialization.
        // Skip if it already exists (INIT_DB=never 时数据库不会被清，账号可能已存在，重复注册会抛唯一键冲突导致应用退出)
        if (customerService.getCustomerByEmail("foo@mail.com") == null) {
            customerService.signUp("foo@mail.com", "123456", "Foo", "Bar");
        }
    }
}
