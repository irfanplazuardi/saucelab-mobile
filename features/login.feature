Feature: Login

    As a user of SauceDemo
    I want to log in with different types of credentials
    So that I can verify both successful and failed login behaviors


Background: Visit Website
    Given user visit saucelabe

Scenario Outline: Login with Valid Username and Password
    When I enter username "<username>" and password "<password>"
    Then I should be redirected to the inventory page

    Examples:
        | username                  | password      |
        | standard_user             | secret_sauce  | 
        | problem_user              | secret_sauce  |

Scenario Outline: Login with Invalid Username and Password
    When I enter username "<username1>" and password "<password2>"
    Then I should see an error message "<error_message>"

    Examples:
        | username1                  | password2      | error_message                                                             |
        | locked_out_user            | secret_sauce   | Sorry, this user has been locked out.                                     |  
        | standard_user              | secret         | Username and password do not match any user in this service.              |

    