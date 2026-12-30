import ast

NESTED = """def eligible(active, verified):
    if active:
        if verified:
            return True
    return False
"""
GUARDS = """def eligible(active, verified):
    if not active:
        return False
    if not verified:
        return False
    return True
"""


def depth(node):
    children = max((depth(child) for child in ast.iter_child_nodes(node)), default=0)
    return children + int(isinstance(node, ast.If))


for label, source in (("nested", NESTED), ("guards", GUARDS)):
    tree = ast.parse(source)
    branches = sum(isinstance(node, ast.If) for node in ast.walk(tree))
    print(label, "branches:", branches, "depth:", depth(tree))
