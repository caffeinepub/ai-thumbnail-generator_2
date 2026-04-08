/// Migration: drop the `replicateApiKey` stable variable that was removed
/// when Replicate integration was replaced with Pollinations.ai.
module {
  type OldActor = {
    var replicateApiKey : Text;
  };

  type NewActor = {};

  public func run(old : OldActor) : NewActor {
    ignore old.replicateApiKey;
    {};
  };
};
