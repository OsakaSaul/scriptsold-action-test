import requests


def company(domain):
    return requests.get("https://example.com/api", params={"domain": domain}).json()
