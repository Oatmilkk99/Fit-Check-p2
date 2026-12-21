import os
from dotenv import load_dotenv
import resend
from resend.exceptions import ResendError
load_dotenv()
def sendverficatttionnnemail(message,toomail):

    resend.api_key = os.getenv("EMAILKEY")

    params: resend.Emails.SendParams = {
        "from": "Acme <onboarding@mail.tymax.ai>",
        "to": [toomail],
        "subject": "THIS IS AN EMAIL, HUSHHHHH",
        "html": "<strong>"+message+"!"+"</strong>",
    }

    try:
        email = resend.Emails.send(params)
        print(email)
    except ResendError as error:
        print(error)
