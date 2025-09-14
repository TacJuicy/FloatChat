import os
import boto3
from dotenv import load_dotenv
from botocore.exceptions import ClientError, NoCredentialsError

# --- Main Upload Function ---

def upload_to_cloudflare_r2():
    """
    Loads credentials from a .env file and uploads a specified
    file to a Cloudflare R2 bucket.
    """
    # Load environment variables from the .env file
    load_dotenv()

    # Retrieve credentials from environment variables
    try:
        endpoint_url = os.environ['AWS_ENDPOINT']
        access_key_id = os.environ['AWS_ACCESS_KEY_ID']
        secret_access_key = os.environ['AWS_SECRET_ACCESS_KEY']
        bucket_name = os.environ['AWS_BUCKET_NAME']
        region = os.environ['AWS_REGION']
    except KeyError as e:
        print(f"❌ Error: Missing environment variable: {e}")
        print("Please ensure your .env file is complete and in the same directory.")
        return

    # File to be uploaded
    local_file_path = "report.pdf"
    object_name_in_bucket = "report.pdf" # How the file will be named in R2

    # Check if the report.pdf file exists
    if not os.path.exists(local_file_path):
        print(f"❌ Error: The file '{local_file_path}' was not found.")
        print("Please create a 'report.pdf' file in this directory to upload.")
        return

    print("Credentials loaded. Connecting to Cloudflare R2...")

    try:
        # Create an S3 client configured for R2
        s3_client = boto3.client(
            service_name='s3',
            endpoint_url=endpoint_url,
            aws_access_key_id=access_key_id,
            aws_secret_access_key=secret_access_key,
            region_name=region
        )

        print(f"Uploading '{local_file_path}' to bucket '{bucket_name}'...")

        # Upload the file
        s3_client.upload_file(local_file_path, bucket_name, object_name_in_bucket)

        print("✅ Upload successful!")
        
        # Construct and print the public URL
        account_id = endpoint_url.split('.')[0].split('//')[1]
        public_url = f"https://pub-{account_id}.r2.dev/{object_name_in_bucket}"
        print(f"🔗 Public URL (if bucket is public): {public_url}")

    except NoCredentialsError:
        print("❌ Error: Credentials not available or incorrect.")
    except ClientError as e:
        print(f"❌ A client error occurred: {e}")
    except Exception as e:
        print(f"❌ An unexpected error occurred: {e}")


# --- Run the Script ---
if __name__ == "__main__":
    upload_to_cloudflare_r2()