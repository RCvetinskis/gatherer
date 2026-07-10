class UserSerializer < ActiveModel::Serializer
  attributes :id, :email, :username, :created_at, :locale

  def created_at
    I18n.l(object.created_at, format: :default)
  end
end
