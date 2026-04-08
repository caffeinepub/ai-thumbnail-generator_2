module {
  public type Timestamp = Int;

  public type ThumbnailId = Nat;

  public type Category = {
    #tech;
    #news;
    #gaming;
    #motivation;
  };

  public type Style = {
    #bold;
    #clickbait;
    #dark;
    #viral;
  };

  public type GenerateError = {
    #apiError : Text;
    #timeout;
    #invalidInput : Text;
  };
};
