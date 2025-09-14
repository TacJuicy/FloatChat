"""create chats table"""
from alembic import op
import sqlalchemy as sa
revision = '0001_create_chats'
down_revision = None
branch_labels = None
depends_on = None
def upgrade():
    op.create_table(
        'chats',
        sa.Column('id', sa.Integer, primary_key=True),
        sa.Column('message', sa.Text(), nullable=False),
        sa.Column('response', sa.Text(), nullable=False),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )
def downgrade():
    op.drop_table('chats')
