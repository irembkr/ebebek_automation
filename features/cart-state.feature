Feature: Shopping Cart State

@regression
@state
@cart

Scenario: Guest cart is preserved after login

    Given user opens ebebek homepage
    When guest adds product to cart
    And user logs in from cart
    Then cart should still contain the product