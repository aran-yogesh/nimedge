def greet(name):
    """
    Returns a personalized greeting message.
    
    Args:
        name: The name of the person to greet
        
    Returns:
        A greeting message string
    """
    return f"Hello, {name}! Welcome to the project."


def goodbye(name):
    """
    Returns a personalized farewell message.
    
    Args:
        name: The name of the person to say goodbye to
        
    Returns:
        A farewell message string
    """
    return f"Goodbye, {name}! See you soon."


if __name__ == "__main__":
    # Demonstrate both functions with the name "Alice"
    print(greet("Alice"))
    print(goodbye("Alice"))
