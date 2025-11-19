Feature: Checkout

  Background:
    Given user already login saucedemo

  Scenario Outline: Checkout item successfully 
    When user in inventory list page click add to cart button for "<item>" it will show amount 1 in cart icon
    Then the item "<item>" will be added to the cart with price <price>
    When user in cart page click checkout button and fill in the checkout information with "<firstName>", "<lastName>", and "<postalCode>" then click continue button and click finish button
    Then user will be redirected to checkout complete page with message 'Thank you for your order!'

    Examples:
      | item                | price |firstName  | lastName | postalCode |
      | Sauce Labs Backpack | 29.99 | John      | Doe      | 12345      |