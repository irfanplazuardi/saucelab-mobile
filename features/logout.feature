Feature: Logout

    As a user of SauceDemo
    I want to be able to log out account 

Background: Visit Website
    Given user already login saucedemo

Scenario Outline: Logout successfully 
    When user in inventory list page click menu button and click logout button
    Then user will be redirected to login page