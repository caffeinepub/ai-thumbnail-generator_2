import Common "common";

module {
  public type ThumbnailRequest = {
    title : Text;
    category : Common.Category;
    style : Common.Style;
  };

  public type ThumbnailRecord = {
    id : Common.ThumbnailId;
    title : Text;
    category : Common.Category;
    style : Common.Style;
    imageUrl : Text;
    createdAt : Common.Timestamp;
  };

  public type GenerateResult = {
    #ok : ThumbnailRecord;
    #err : Common.GenerateError;
  };

  public type GetResult = {
    #ok : ThumbnailRecord;
    #notFound;
  };
};
