import os
import requests
import time
from dotenv import load_dotenv

def send_template_message(access_token: str, phone_number_id: str, recipient_number: str):
    """Send approved template message first"""
    
    headers = {
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "application/json"
    }
    
    # Use the hello_world template that works
    template_payload = {
        "messaging_product": "whatsapp",
        "to": recipient_number,
        "type": "template",
        "template": {
            "name": "hello_world",
            "language": {
                "code": "en_US"
            }
        }
    }
    
    try:
        print("📤 Sending template message...")
        response = requests.post(
            f"https://graph.facebook.com/v22.0/{phone_number_id}/messages",
            headers=headers,
            json=template_payload,
            timeout=30
        )
        
        response.raise_for_status()
        data = response.json()
        message_id = data.get('messages', [{}])[0].get('id', 'Unknown')
        print(f"✅ Template message sent! ID: {message_id}")
        return True
        
    except Exception as e:
        print(f"❌ Template message failed: {e}")
        return False

def send_followup_text(access_token: str, phone_number_id: str, recipient_number: str, text: str):
    """Send follow-up text message (works after template message within 24hrs)"""
    
    headers = {
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "application/json"
    }
    
    text_payload = {
        "messaging_product": "whatsapp",
        "to": recipient_number,
        "type": "text",
        "text": {
            "body": text
        }
    }
    
    try:
        print("📤 Sending follow-up text...")
        response = requests.post(
            f"https://graph.facebook.com/v22.0/{phone_number_id}/messages",
            headers=headers,
            json=text_payload,
            timeout=30
        )
        
        response.raise_for_status()
        data = response.json()
        message_id = data.get('messages', [{}])[0].get('id', 'Unknown')
        print(f"✅ Follow-up text sent! ID: {message_id}")
        return True
        
    except Exception as e:
        print(f"❌ Follow-up text failed: {e}")
        return False

def send_document_message(access_token: str, phone_number_id: str, recipient_number: str, file_url: str, caption: str):
    """Send document (works after template message within 24hrs)"""
    
    headers = {
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "application/json"
    }
    
    doc_payload = {
        "messaging_product": "whatsapp",
        "to": recipient_number,
        "type": "document",
        "document": {
            "link": file_url,
            "caption": caption
        }
    }
    
    try:
        print("📤 Sending document...")
        response = requests.post(
            f"https://graph.facebook.com/v22.0/{phone_number_id}/messages",
            headers=headers,
            json=doc_payload,
            timeout=30
        )
        
        response.raise_for_status()
        data = response.json()
        message_id = data.get('messages', [{}])[0].get('id', 'Unknown')
        print(f"✅ Document sent! ID: {message_id}")
        return True
        
    except Exception as e:
        print(f"❌ Document failed: {e}")
        return False

def send_whatsapp_report_with_template(file_url: str):
    """
    Send WhatsApp report using template message approach
    """
    load_dotenv()
    
    try:
        access_token = os.environ['META_ACCESS_TOKEN']
        phone_number_id = os.environ['META_PHONE_NUMBER_ID']
        recipient_number = os.environ['RECIPIENT_WHATSAPP_NUMBER']
    except KeyError as e:
        print(f"❌ Missing environment variable: {e}")
        return False
    
    print("🚀 Starting WhatsApp report automation (Template Method)...")
    print(f"📱 Sending to: {recipient_number}")
    print(f"📄 PDF URL: {file_url}")
    
    # Step 1: Send template message to initiate conversation
    template_success = send_template_message(access_token, phone_number_id, recipient_number)
    
    if not template_success:
        print("❌ Template message failed. Cannot proceed.")
        return False
    
    # Wait a bit for the template to be processed
    print("⏳ Waiting 3 seconds...")
    time.sleep(3)
    
    # Step 2: Send the report description text
    text_success = send_followup_text(
        access_token, phone_number_id, recipient_number,
        "This is AI Generated report of Week1.csv data"
    )
    
    if text_success:
        # Wait before sending document
        print("⏳ Waiting 2 seconds before sending document...")
        time.sleep(2)
        
        # Step 3: Send the PDF document
        doc_success = send_document_message(
            access_token, phone_number_id, recipient_number,
            file_url, "Week1 AI Generated Report"
        )
        
        if doc_success:
            print("🎉 All messages sent successfully!")
            return True
        else:
            print("⚠️  Template and text sent, but document failed.")
            return False
    else:
        print("⚠️  Template sent, but follow-up text failed.")
        return False

def create_custom_template():
    """
    Instructions for creating a custom template with your report text
    """
    print("\n📋 CREATE CUSTOM MESSAGE TEMPLATE:")
    print("=" * 50)
    print("Go to Meta Business Manager and create a template with:")
    print()
    print("Template Name: ai_report_notification")
    print("Category: UTILITY")
    print("Language: English (US)")
    print()
    print("Template Content:")
    print("---")
    print("This is AI Generated report of {{1}}.csv data")
    print("---")
    print()
    print("Then use it like this:")
    
    template_code = '''
    template_payload = {
        "messaging_product": "whatsapp",
        "to": recipient_number,
        "type": "template",
        "template": {
            "name": "ai_report_notification",
            "language": {"code": "en_US"},
            "components": [{
                "type": "body",
                "parameters": [{
                    "type": "text",
                    "text": "Week1"
                }]
            }]
        }
    }
    '''
    print(template_code)

if __name__ == "__main__":
    # Your public PDF URL
    report_url = "https://pub-a710bc6b22904e7f8ca54b98f8304e68.r2.dev/report.pdf"
    
    success = send_whatsapp_report_with_template(report_url)
    
    if success:
        print("\n✅ WhatsApp report sent successfully!")
    else:
        print("\n❌ Some messages failed.")
        
    print("\n💡 FOR FUTURE: Create a custom template")
    create_custom_template()
    
    print("\n🔍 WHY THIS HAPPENS:")
    print("- Your WhatsApp Business account requires approved templates")
    print("- You can't send random text as first message")
    print("- After template message, you have 24hrs to send free-form messages")
    print("- Apply for business verification to remove this restriction")