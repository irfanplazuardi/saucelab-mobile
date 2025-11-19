Feature: Add To Cart

  Background:
    Given user already login saucedemo

  Scenario Outline: Add single item to cart successfully
    When user in inventory list page click add to cart button for "<item>" it will show amount 1 in cart icon
    Then the item "<item>" will be added to the cart with price <price>

    Examples:
      | item                | price |
      | Sauce Labs Backpack | 29.99 |

  Scenario Outline: Add multiple items to cart successfully
    When user in inventory list page click add to cart button for "<item1>" and "<item2>" it will show amount 2 in cart icon
    Then the items "<item1>" and "<item2>" will be added to the cart with prices <price1> and <price2>

    Examples:
      | item1               | price1 | item2                 | price2 |
      | Sauce Labs Backpack | 29.99  | Sauce Labs Bike Light | 9.99   |
