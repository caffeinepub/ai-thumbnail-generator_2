import List "mo:core/List";
import Types "types/thumbnail";
import ThumbnailMixin "mixins/thumbnail-api";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import Migration "migration";

(with migration = Migration.run)
actor {
  let thumbnails = List.empty<Types.ThumbnailRecord>();

  include MixinObjectStorage();
  include ThumbnailMixin(thumbnails);
};
