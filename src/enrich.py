import os
import requests


def company(domain):
    return requests.get("https://example.com/api", params={"domain": domain}).json()


def profile(linkedin_url):
    return requests.get(
        "https://nubela.co/proxycurl/api/v2/linkedin",
        params={"url": linkedin_url},
        headers={"Authorization": "Bearer " + os.environ["PROXYCURL_API_KEY"]},
    ).json()
